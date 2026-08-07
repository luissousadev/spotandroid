import { NgModule } from '@angular/core';
import { PreloadAllModules, RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  {
    path: 'splash',
    loadChildren: () => import('./pages/splash/splash.module').then( m => m.SplashPageModule)
  },
  {
    path: 'login',
    loadChildren: () => import('./pages/login/login.module').then( m => m.LoginPageModule)
  },
  {
    path: 'criar-conta',
    loadChildren: () => import('./pages/criar-conta/criar-conta.module').then( m => m.CriarContaPageModule)
  },
  {
    path: 'redefinir-senha',
    loadChildren: () => import('./pages/redefinir-senha/redefinir-senha.module').then( m => m.RedefinirSenhaPageModule)
  },
  {
    path: 'tabs',
    loadChildren: () => import('./tabs/tabs.module').then( m => m.TabsPageModule)
  },
  {
    // Fora das abas de propósito: aqui a porta acabou de ser liberada e não
    // há como voltar, então a tela não deve ter tab bar nem botão "Voltar".
    path: 'instrucoes-retirada',
    loadChildren: () =>
      import('./pages/instrucoes-retirada/instrucoes-retirada.module').then(
        (m) => m.InstrucoesRetiradaPageModule,
      ),
  },
  {
    path: 'instrucoes-devolucao',
    loadChildren: () =>
      import('./pages/instrucoes-devolucao/instrucoes-devolucao.module').then(
        (m) => m.InstrucoesDevolucaoPageModule,
      ),
  },
  {
    path: '',
    redirectTo: 'splash',
    pathMatch: 'full'
  },
];

@NgModule({
  imports: [
    RouterModule.forRoot(routes, { preloadingStrategy: PreloadAllModules })
  ],
  exports: [RouterModule]
})
export class AppRoutingModule { }
