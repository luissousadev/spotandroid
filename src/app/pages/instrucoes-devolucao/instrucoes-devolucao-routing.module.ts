import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { InstrucoesDevolucaoPage } from './instrucoes-devolucao.page';

const routes: Routes = [
  {
    path: '',
    component: InstrucoesDevolucaoPage,
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class InstrucoesDevolucaoPageRoutingModule {}
