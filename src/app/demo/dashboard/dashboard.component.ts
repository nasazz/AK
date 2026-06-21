import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

interface KpiCard {
  title: string;
  value: number;
  target: number;
  unit: string;
  trend: string;
  trendUp: boolean;
  icon: string;
  color: string;
  bgColor: string;
}

interface Task {
  name: string;
  progress: number;
  priority: 'high' | 'medium' | 'low';
  assignee: string;
  due: string;
}

interface Activity {
  text: string;
  sub: string;
  time: string;
  icon: string;
  color: string;
}

interface ChartBar {
  label: string;
  value: number;
  color: string;
}

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss'
})
export class DashboardComponent implements OnInit {
  animatedValues = signal<number[]>([0, 0, 0, 0]);

  kpis: KpiCard[] = [
    { title: 'Demandes actives', value: 124, target: 150, unit: '', trend: '+12%', trendUp: true, icon: 'pi-inbox', color: 'text-indigo-500', bgColor: 'bg-indigo-500/10' },
    { title: 'Taux d\'approbation', value: 87, target: 100, unit: '%', trend: '+5pts', trendUp: true, icon: 'pi-check-circle', color: 'text-emerald-500', bgColor: 'bg-emerald-500/10' },
    { title: 'Temps moyen traitement', value: 2, target: 5, unit: 'j', trend: '-1.3j', trendUp: true, icon: 'pi-clock', color: 'text-violet-500', bgColor: 'bg-violet-500/10' },
    { title: 'Documents validés', value: 348, target: 400, unit: '', trend: '+23%', trendUp: true, icon: 'pi-file-check', color: 'text-amber-500', bgColor: 'bg-amber-500/10' },
  ];

  tasks: Task[] = [
    { name: 'Validation contrats Q3', progress: 75, priority: 'high', assignee: 'A. Martin', due: 'Aujourd\'hui' },
    { name: 'Onboarding 5 nouveaux employés', progress: 40, priority: 'medium', assignee: 'S. Dupont', due: 'Demain' },
    { name: 'Audit immobilier Zone Nord', progress: 90, priority: 'high', assignee: 'L. Bernard', due: 'Vendredi' },
    { name: 'Rapport mensuel maintenance', progress: 20, priority: 'low', assignee: 'P. Moreau', due: 'Lundi' },
  ];

  activities: Activity[] = [
    { text: 'Demande REQ-127 approuvée', sub: 'par A. Martin · Manager RH', time: 'Il y a 5 min', icon: 'pi-check-circle', color: 'text-emerald-500' },
    { text: 'Document "Contrat Q3-2026" déposé', sub: 'par S. Dupont', time: 'Il y a 18 min', icon: 'pi-file-plus', color: 'text-indigo-400' },
    { text: 'Workflow CLO-45 clôturé', sub: 'Direction · Automatique', time: 'Il y a 42 min', icon: 'pi-flag-fill', color: 'text-violet-400' },
    { text: 'Demande REQ-126 rejetée', sub: 'par L. Bernard · Motif: incomplet', time: 'Il y a 1h', icon: 'pi-times-circle', color: 'text-red-400' },
    { text: 'Nouveau utilisateur ajouté', sub: 'P. Moreau · Rôle: Employé', time: 'Il y a 2h', icon: 'pi-user-plus', color: 'text-amber-400' },
  ];

  chartBars: ChartBar[] = [
    { label: 'Jan', value: 65, color: 'bg-indigo-500' },
    { label: 'Fév', value: 78, color: 'bg-indigo-500' },
    { label: 'Mar', value: 54, color: 'bg-indigo-500' },
    { label: 'Avr', value: 91, color: 'bg-indigo-500' },
    { label: 'Mai', value: 82, color: 'bg-indigo-500' },
    { label: 'Jun', value: 87, color: 'bg-emerald-500' },
  ];

  donutSegments = [
    { label: 'Immobilier', value: 35, color: '#6366f1' },
    { label: 'RH', value: 28, color: '#10b981' },
    { label: 'Maintenance', value: 22, color: '#8b5cf6' },
    { label: 'Administration', value: 15, color: '#f59e0b' },
  ];

  getPriorityClass(p: string): string {
    return p === 'high' ? 'bg-red-500/10 text-red-400 border-red-500/20'
      : p === 'medium' ? 'bg-amber-500/10 text-amber-400 border-amber-500/20'
      : 'bg-slate-500/10 text-slate-400 border-slate-500/20';
  }

  getProgressColor(p: number): string {
    return p >= 75 ? 'bg-emerald-500' : p >= 40 ? 'bg-indigo-500' : 'bg-amber-500';
  }

  ngOnInit() {
    // Animate KPI counters
    const targets = this.kpis.map(k => k.value);
    const steps = 40;
    let step = 0;
    const interval = setInterval(() => {
      step++;
      this.animatedValues.set(targets.map(t => Math.round((t * step) / steps)));
      if (step >= steps) clearInterval(interval);
    }, 25);
  }
}
