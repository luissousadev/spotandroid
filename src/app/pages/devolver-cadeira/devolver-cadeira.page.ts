import { Component, ElementRef, OnDestroy, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { Location } from '@angular/common';

import { RentalService } from '../../services/rental.service';
import { calculateRentalValue } from '../../shared/pricing';

/** API nativa de leitura de código de barras/QR, disponível em navegadores Chromium recentes. */
interface DetectedBarcode {
  rawValue: string;
}
interface BarcodeDetectorLike {
  detect(source: HTMLVideoElement): Promise<DetectedBarcode[]>;
}
interface BarcodeDetectorConstructor {
  new (options: { formats: string[] }): BarcodeDetectorLike;
}

/**
 * Diferente da retirada (porta fixa e conhecida), a devolução aceita
 * qualquer porta livre da estação — validamos o formato do código, não um
 * valor exato. Em produção isso viria da API (lista de portas livres).
 */
const DOOR_CODE_PATTERN = /^SPOT-[A-Z]\d{2}$/i;

@Component({
  selector: 'app-devolver-cadeira',
  templateUrl: './devolver-cadeira.page.html',
  styleUrls: ['./devolver-cadeira.page.scss'],
  standalone: false,
})
export class DevolverCadeiraPage implements OnDestroy {
  @ViewChild('video') videoRef?: ElementRef<HTMLVideoElement>;

  codigo = '';
  errorMessage = '';
  submitting = false;

  cameraReady = false;
  cameraError = false;

  private stream: MediaStream | null = null;
  private detectionTimer?: ReturnType<typeof setInterval>;

  constructor(
    private readonly router: Router,
    private readonly location: Location,
    private readonly rental: RentalService,
  ) {}

  ionViewDidEnter(): void {
    this.startCamera();
  }

  ionViewWillLeave(): void {
    this.stopCamera();
  }

  ngOnDestroy(): void {
    this.stopCamera();
  }

  goBack(): void {
    this.location.back();
  }

  confirmarCodigo(): void {
    this.errorMessage = '';

    const digitado = this.codigo.trim().toUpperCase();
    if (!digitado) {
      this.errorMessage = 'Digite o código da porta.';
      return;
    }

    if (!DOOR_CODE_PATTERN.test(digitado)) {
      this.errorMessage = 'Código inválido. Verifique e tente novamente.';
      return;
    }

    const active = this.rental.getActiveRental();
    if (!active) {
      this.errorMessage = 'Não encontramos um aluguel em andamento.';
      return;
    }

    this.submitting = true;
    const elapsedMs = Date.now() - new Date(active.startedAt).getTime();
    this.rental.endRental(calculateRentalValue(elapsedMs));
    this.submitting = false;
    this.router.navigateByUrl('/tabs/instrucoes-devolucao');
  }

  private async startCamera(): Promise<void> {
    this.cameraError = false;

    if (!navigator.mediaDevices?.getUserMedia) {
      this.cameraError = true;
      return;
    }

    try {
      this.stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'environment' },
        audio: false,
      });

      if (this.videoRef) {
        this.videoRef.nativeElement.srcObject = this.stream;
        await this.videoRef.nativeElement.play();
      }

      this.cameraReady = true;
      this.startBarcodeDetection();
    } catch {
      // Permissão negada, sem câmera disponível, ou contexto não seguro.
      this.cameraError = true;
      this.cameraReady = false;
    }
  }

  private stopCamera(): void {
    this.stream?.getTracks().forEach((track) => track.stop());
    this.stream = null;
    this.cameraReady = false;

    if (this.detectionTimer) {
      clearInterval(this.detectionTimer);
      this.detectionTimer = undefined;
    }
  }

  /** Leitura automática do QR Code via BarcodeDetector nativo, quando suportado (progressive enhancement). */
  private startBarcodeDetection(): void {
    const BarcodeDetectorCtor = (window as unknown as { BarcodeDetector?: BarcodeDetectorConstructor })
      .BarcodeDetector;

    if (!BarcodeDetectorCtor || !this.videoRef) {
      return;
    }

    const detector = new BarcodeDetectorCtor({ formats: ['qr_code'] });

    this.detectionTimer = setInterval(async () => {
      if (!this.videoRef || this.submitting) {
        return;
      }
      try {
        const codes = await detector.detect(this.videoRef.nativeElement);
        if (codes.length > 0 && codes[0].rawValue) {
          this.codigo = codes[0].rawValue;
          this.confirmarCodigo();
        }
      } catch {
        // Detecção indisponível neste dispositivo — segue só com entrada manual.
      }
    }, 800);
  }
}
