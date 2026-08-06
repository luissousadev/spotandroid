import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';

import { DadosPagamentoPageRoutingModule } from './dados-pagamento-routing.module';
import { DadosPagamentoPage } from './dados-pagamento.page';

@NgModule({
  imports: [CommonModule, IonicModule, DadosPagamentoPageRoutingModule],
  declarations: [DadosPagamentoPage],
})
export class DadosPagamentoPageModule {}
