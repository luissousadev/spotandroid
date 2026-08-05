import { Component } from '@angular/core';

@Component({
  selector: 'app-tabs',
  templateUrl: './tabs.page.html',
  styleUrls: ['./tabs.page.scss'],
  standalone: false,
})
export class TabsPage {
  activeTab: 'home' | 'suporte' | 'perfil' = 'home';

  onTabsChange(event: { tab: string }): void {
    this.activeTab = event.tab as 'home' | 'suporte' | 'perfil';
  }
}
