import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';

import { HistoricoDeUsoPageRoutingModule } from './historico-de-uso-routing.module';
import { HistoricoDeUsoPage } from './historico-de-uso.page';

@NgModule({
  imports: [CommonModule, IonicModule, HistoricoDeUsoPageRoutingModule],
  declarations: [HistoricoDeUsoPage],
})
export class HistoricoDeUsoPageModule {}
