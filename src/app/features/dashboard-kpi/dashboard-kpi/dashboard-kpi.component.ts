import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-dashboard-kpi',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard-kpi.component.html',
  styleUrl: './dashboard-kpi.component.scss'
})
export class DashboardKpiComponent {
  kpis = [
    { title: 'Demandes Actives', value: '1,248', trend: '+12%', color: 'from-emerald-400 to-teal-500' },
    { title: 'Taux de Résolution', value: '94.2%', trend: '+2.4%', color: 'from-indigo-400 to-purple-500' },
    { title: 'Temps Moyen', value: '1.4h', trend: '-15%', color: 'from-orange-400 to-red-500' }
  ];

  recentActivities = [
    { text: 'Nouvelle demande de maintenance (REQ-092)', time: 'Il y a 5 min' },
    { text: 'Contrat RH approuvé par la direction', time: 'Il y a 23 min' },
    { text: 'Mise à jour du système documentaire', time: 'Il y a 1h' },
    { text: 'Clôture du ticket client (SRV-882)', time: 'Il y a 2h' }
  ];

  pendingTasks = [
    { task: 'Validation budget IT', progress: 75 },
    { task: 'Audit de sécurité Q3', progress: 40 },
    { task: 'Onboarding nouveaux employés', progress: 90 }
  ];
}
