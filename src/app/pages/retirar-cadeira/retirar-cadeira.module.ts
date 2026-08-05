import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';

import { RetirarCadeiraPageRoutingModule } from './retirar-cadeira-routing.module';
import { RetirarCadeiraPage } from './retirar-cadeira.page';

@NgModule({
  imports: [CommonModule, FormsModule, IonicModule, RetirarCadeiraPageRoutingModule],
  declarations: [RetirarCadeiraPage],
})
export class RetirarCadeiraPageModule {}
