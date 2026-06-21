import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, RouterLink, RouterLinkActive } from '@angular/router';

interface NavItem {
  label: string;
  icon: string;
  route: string;
  badge?: string;
}

@Component({
  selector: 'app-demo-shell',
  standalone: true,
  imports: [CommonModule, RouterModule, RouterLink, RouterLinkActive],
  templateUrl: './demo-shell.component.html',
  styleUrl: './demo-shell.component.scss'
})
export class DemoShellComponent {
  sidebarCollapsed = signal(false);
  isDarkMode = signal(true);

  navItems: NavItem[] = [
    { label: 'Dashboard', icon: 'pi-chart-bar', route: '/demo/dashboard' },
    { label: 'Demandes', icon: 'pi-inbox', route: '/demo/requests', badge: '3' },
    { label: "Approbations", icon: 'pi-check-circle', route: '/demo/workflow', badge: '2' },
    { label: 'Documents', icon: 'pi-folder-open', route: '/demo/documents' },
  ];

  toggleSidebar() {
    this.sidebarCollapsed.update(v => !v);
  }

  toggleTheme() {
    const html = document.documentElement;
    html.classList.toggle('dark');
    this.isDarkMode.set(html.classList.contains('dark'));
    const themeLink = document.getElementById('theme-css') as HTMLLinkElement;
    themeLink.href = this.isDarkMode()
      ? 'assets/themes/aura-dark-slate/theme.css'
      : 'assets/themes/aura-light-slate/theme.css';
  }

  getCurrentLabel(): string {
    const path = window.location.pathname;
    const item = this.navItems.find(n => path.includes(n.route.split('/').pop()!));
    return item?.label ?? 'Dashboard';
  }
}
