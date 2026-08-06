import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HistoricoDeUsoPage } from './historico-de-uso.page';

const routes: Routes = [
  {
    path: '',
    component: HistoricoDeUsoPage,
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class HistoricoDeUsoPageRoutingModule {}
