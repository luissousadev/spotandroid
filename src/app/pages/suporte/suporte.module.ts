import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';

import { SuportePageRoutingModule } from './suporte-routing.module';
import { SuportePage } from './suporte.page';

@NgModule({
  imports: [CommonModule, IonicModule, SuportePageRoutingModule],
  declarations: [SuportePage],
})
export class SuportePageModule {}
