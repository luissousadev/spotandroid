import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-suporte',
  templateUrl: './suporte.page.html',
  styleUrls: ['./suporte.page.scss'],
  standalone: false,
})
export class SuportePage {
  constructor(private readonly router: Router) {}

  openFaleConosco(): void {
    this.router.navigateByUrl('/tabs/fale-conosco');
  }

  openPerguntasFrequentes(): void {
    this.router.navigateByUrl('/tabs/perguntas-frequentes');
  }
}
