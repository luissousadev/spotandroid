import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';

import { InstrucoesRetiradaPageRoutingModule } from './instrucoes-retirada-routing.module';
import { InstrucoesRetiradaPage } from './instrucoes-retirada.page';

@NgModule({
  imports: [CommonModule, IonicModule, InstrucoesRetiradaPageRoutingModule],
  declarations: [InstrucoesRetiradaPage],
})
export class InstrucoesRetiradaPageModule {}
