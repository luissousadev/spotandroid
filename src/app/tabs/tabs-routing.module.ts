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
        path: 'alterar-senha',
        loadChildren: () =>
          import('../pages/alterar-senha/alterar-senha.module').then((m) => m.AlterarSenhaPageModule),
      },
      {
        path: 'historico-de-uso',
        loadChildren: () =>
          import('../pages/historico-de-uso/historico-de-uso.module').then((m) => m.HistoricoDeUsoPageModule),
      },
      {
        path: 'dados-pagamento',
        loadChildren: () =>
          import('../pages/dados-pagamento/dados-pagamento.module').then((m) => m.DadosPagamentoPageModule),
      },
      {
        path: 'pagamento',
        loadChildren: () => import('../pages/pagamento/pagamento.module').then((m) => m.PagamentoPageModule),
      },
      {
        path: 'instrucoes-retirada',
        loadChildren: () =>
          import('../pages/instrucoes-retirada/instrucoes-retirada.module').then(
            (m) => m.InstrucoesRetiradaPageModule,
          ),
      },
      {
        path: 'cadeira-liberada',
        loadChildren: () =>
          import('../pages/cadeira-liberada/cadeira-liberada.module').then((m) => m.CadeiraLiberadaPageModule),
      },
      {
        path: 'devolver-cadeira',
        loadChildren: () =>
          import('../pages/devolver-cadeira/devolver-cadeira.module').then((m) => m.DevolverCadeiraPageModule),
      },
      {
        path: 'instrucoes-devolucao',
        loadChildren: () =>
          import('../pages/instrucoes-devolucao/instrucoes-devolucao.module').then(
            (m) => m.InstrucoesDevolucaoPageModule,
          ),
      },
      {
        path: 'cadeira-devolvida',
        loadChildren: () =>
          import('../pages/cadeira-devolvida/cadeira-devolvida.module').then((m) => m.CadeiraDevolvidaPageModule),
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
