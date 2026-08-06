import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { TabsPage } from './tabs.page';

const routes: Routes = [
  {
    path: '',
    component: TabsPage,
    children: [
      {
        path: 'home',
        loadChildren: () => import('../home/home.module').then((m) => m.HomePageModule),
      },
      {
        path: 'suporte',
        loadChildren: () => import('../pages/suporte/suporte.module').then((m) => m.SuportePageModule),
      },
      {
        path: 'perfil',
        loadChildren: () => import('../pages/perfil/perfil.module').then((m) => m.PerfilPageModule),
      },
      {
        path: 'retirar-cadeira',
        loadChildren: () =>
          import('../pages/retirar-cadeira/retirar-cadeira.module').then((m) => m.RetirarCadeiraPageModule),
      },
      {
        path: 'fale-conosco',
        loadChildren: () =>
          import('../pages/fale-conosco/fale-conosco.module').then((m) => m.FaleConoscoPageModule),
      },
      {
        path: 'perguntas-frequentes',
        loadChildren: () =>
          import('../pages/perguntas-frequentes/perguntas-frequentes.module').then(
            (m) => m.PerguntasFrequentesPageModule,
          ),
      },
      {
        path: 'dados-pessoais',
        loadChildren: () =>
          import('../pages/dados-pessoais/dados-pessoais.module').then((m) => m.DadosPessoaisPageModule),
      },
      {
        path: '',
        redirectTo: 'home',
        pathMatch: 'full',
      },
    ],
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class TabsPageRoutingModule {}
