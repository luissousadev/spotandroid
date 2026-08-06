import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';

import { DevolverCadeiraPageRoutingModule } from './devolver-cadeira-routing.module';
import { DevolverCadeiraPage } from './devolver-cadeira.page';

@NgModule({
  imports: [CommonModule, FormsModule, IonicModule, DevolverCadeiraPageRoutingModule],
  declarations: [DevolverCadeiraPage],
})
export class DevolverCadeiraPageModule {}
