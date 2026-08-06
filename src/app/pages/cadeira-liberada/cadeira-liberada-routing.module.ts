import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CadeiraLiberadaPage } from './cadeira-liberada.page';

const routes: Routes = [
  {
    path: '',
    component: CadeiraLiberadaPage,
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class CadeiraLiberadaPageRoutingModule {}
