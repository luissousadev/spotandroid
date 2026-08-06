import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { DevolverCadeiraPage } from './devolver-cadeira.page';

const routes: Routes = [
  {
    path: '',
    component: DevolverCadeiraPage,
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class DevolverCadeiraPageRoutingModule {}
