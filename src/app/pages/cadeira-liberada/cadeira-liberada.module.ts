import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';

import { CadeiraLiberadaPageRoutingModule } from './cadeira-liberada-routing.module';
import { CadeiraLiberadaPage } from './cadeira-liberada.page';

@NgModule({
  imports: [CommonModule, IonicModule, CadeiraLiberadaPageRoutingModule],
  declarations: [CadeiraLiberadaPage],
})
export class CadeiraLiberadaPageModule {}
