import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';

import { PagamentoPageRoutingModule } from './pagamento-routing.module';
import { PagamentoPage } from './pagamento.page';

@NgModule({
  imports: [CommonModule, IonicModule, PagamentoPageRoutingModule],
  declarations: [PagamentoPage],
})
export class PagamentoPageModule {}
