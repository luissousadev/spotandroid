import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

import { RentalService } from '../../services/rental.service';

@Component({
  selector: 'app-instrucoes-devolucao',
  templateUrl: './instrucoes-devolucao.page.html',
  styleUrls: ['./instrucoes-devolucao.page.scss'],
  standalone: false,
})
export class InstrucoesDevolucaoPage implements OnInit {
  stationCode = '';

  constructor(
    private readonly rental: RentalService,
    private readonly router: Router,
  ) {}

  ngOnInit(): void {
    // O aluguel já foi encerrado no scan do QR Code — a porta vem do uso recém-arquivado
    // no histórico (mesma fonte que a tela de confirmação usa), não há mais aluguel ativo.
    const [lastUse] = this.rental.getHistory();
    if (!lastUse) {
      // Acesso direto à rota sem nenhum uso concluído — não há porta para guardar a cadeira.
      this.router.navigateByUrl('/tabs/home');
      return;
    }

    this.stationCode = lastUse.stationCode;
  }

  continuar(): void {
    this.router.navigateByUrl('/tabs/cadeira-devolvida');
  }
}
