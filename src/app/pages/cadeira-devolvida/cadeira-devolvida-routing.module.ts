import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CadeiraDevolvidaPage } from './cadeira-devolvida.page';

const routes: Routes = [
  {
    path: '',
    component: CadeiraDevolvidaPage,
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class CadeiraDevolvidaPageRoutingModule {}
