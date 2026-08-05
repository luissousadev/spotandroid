import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { RetirarCadeiraPage } from './retirar-cadeira.page';

const routes: Routes = [
  {
    path: '',
    component: RetirarCadeiraPage,
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class RetirarCadeiraPageRoutingModule {}
