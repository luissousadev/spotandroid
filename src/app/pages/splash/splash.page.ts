import { Component } from '@angular/core';
import { Router } from '@angular/router';

interface LanguageOption {
  code: string;
  label: string;
  /** Código usado para montar o caminho do ícone em assets/flags/{flagCode}.svg. */
  flagCode: string;
}

@Component({
  selector: 'app-splash',
  templateUrl: './splash.page.html',
  styleUrls: ['./splash.page.scss'],
  standalone: false,
})
export class SplashPage {
  /**
   * Seletor de idioma — por enquanto só afeta a exibição aqui (o app ainda é
   * 100% em português). Quando houver i18n de verdade, é aqui que o idioma
   * escolhido deve disparar a troca de locale do app.
   */
  readonly languages: LanguageOption[] = [
    { code: 'pt-BR', label: 'Português', flagCode: 'br' },
    { code: 'en-US', label: 'English', flagCode: 'us' },
    { code: 'es-ES', label: 'Español', flagCode: 'es' },
  ];

  language = this.languages[0].code;

  constructor(private readonly router: Router) {}

  get selectedLanguage(): LanguageOption {
    return this.languages.find((l) => l.code === this.language) ?? this.languages[0];
  }

  entrar(): void {
    this.router.navigateByUrl('/login');
  }

  criarConta(): void {
    this.router.navigateByUrl('/criar-conta');
  }
}
