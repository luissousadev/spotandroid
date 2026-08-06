import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';

import { InstrucoesDevolucaoPageRoutingModule } from './instrucoes-devolucao-routing.module';
import { InstrucoesDevolucaoPage } from './instrucoes-devolucao.page';

@NgModule({
  imports: [CommonModule, IonicModule, InstrucoesDevolucaoPageRoutingModule],
  declarations: [InstrucoesDevolucaoPage],
})
export class InstrucoesDevolucaoPageModule {}
