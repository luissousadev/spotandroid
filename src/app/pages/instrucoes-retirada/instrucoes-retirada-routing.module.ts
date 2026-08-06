import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { InstrucoesRetiradaPage } from './instrucoes-retirada.page';

const routes: Routes = [
  {
    path: '',
    component: InstrucoesRetiradaPage,
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class InstrucoesRetiradaPageRoutingModule {}
