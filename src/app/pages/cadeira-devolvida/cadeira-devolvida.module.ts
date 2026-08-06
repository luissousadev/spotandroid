import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';

import { CadeiraDevolvidaPageRoutingModule } from './cadeira-devolvida-routing.module';
import { CadeiraDevolvidaPage } from './cadeira-devolvida.page';

@NgModule({
  imports: [CommonModule, IonicModule, CadeiraDevolvidaPageRoutingModule],
  declarations: [CadeiraDevolvidaPage],
})
export class CadeiraDevolvidaPageModule {}
