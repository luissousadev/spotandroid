import { Component } from '@angular/core';
import { Location } from '@angular/common';

@Component({
  selector: 'app-fale-conosco',
  templateUrl: './fale-conosco.page.html',
  styleUrls: ['./fale-conosco.page.scss'],
  standalone: false,
})
export class FaleConoscoPage {
  /** WhatsApp de suporte da SPOT: +55 21 99564-8382 */
  private readonly whatsappNumber = '5521995648382';
  private readonly whatsappMessage = 'Olá! Preciso de ajuda com o app SPOT.';

  readonly whatsappUrl = `https://wa.me/${this.whatsappNumber}?text=${encodeURIComponent(this.whatsappMessage)}`;

  constructor(private readonly location: Location) {}

  goBack(): void {
    this.location.back();
  }
}
