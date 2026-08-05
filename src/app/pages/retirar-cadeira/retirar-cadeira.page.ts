import { Component, ElementRef, OnDestroy, ViewChild } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Location } from '@angular/common';

import { RentalService } from '../../services/rental.service';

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

@Component({
  selector: 'app-retirar-cadeira',
  templateUrl: './retirar-cadeira.page.html',
  styleUrls: ['./retirar-cadeira.page.scss'],
  standalone: false,
})
export class RetirarCadeiraPage implements OnDestroy {
  @ViewChild('video') videoRef?: ElementRef<HTMLVideoElement>;

  /** Código esperado da porta — em produção viria da API da estação, não fixo no front. */
  stationCode = 'SPOT-A07';

  codigo = '';
  errorMessage = '';
  submitting = false;

  cameraReady = false;
  cameraError = false;

  private stream: MediaStream | null = null;
  private detectionTimer?: ReturnType<typeof setInterval>;

  constructor(
    private readonly route: ActivatedRoute,
    private readonly router: Router,
    private readonly location: Location,
    private readonly rental: RentalService,
  ) {
    const fromQuery = this.route.snapshot.queryParamMap.get('estacao');
    if (fromQuery) {
      this.stationCode = fromQuery;
    }
  }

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

    if (digitado !== this.stationCode.toUpperCase()) {
      this.errorMessage = 'Código inválido. Verifique e tente novamente.';
      return;
    }

    this.submitting = true;
    this.rental.startRental(this.stationCode);
    this.submitting = false;
    this.router.navigateByUrl('/tabs/home');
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
