import { Component, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

type Stage = 'creation' | 'manager' | 'direction' | 'cloture';

interface WorkflowCard {
  id: string;
  title: string;
  requester: string;
  type: string;
  priority: 'high' | 'medium' | 'low';
  stage: Stage;
  date: string;
  avatar: string;
}

interface StageConfig {
  key: Stage;
  label: string;
  icon: string;
  color: string;
  bgColor: string;
  borderColor: string;
  description: string;
}

@Component({
  selector: 'app-workflow',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './workflow.component.html',
  styleUrl: './workflow.component.scss'
})
export class WorkflowComponent {
  cards = signal<WorkflowCard[]>([
    { id: 'WF-001', title: 'Demande de congés annuels', requester: 'A. Martin', type: 'RH', priority: 'medium', stage: 'creation', date: '18/06', avatar: 'AM' },
    { id: 'WF-002', title: 'Achat équipement serveur', requester: 'P. Moreau', type: 'IT', priority: 'high', stage: 'manager', date: '17/06', avatar: 'PM' },
    { id: 'WF-003', title: 'Renouvellement bail bureau', requester: 'T. Petit', type: 'Immobilier', priority: 'high', stage: 'direction', date: '15/06', avatar: 'TP' },
    { id: 'WF-004', title: 'Formation équipe commerciale', requester: 'S. Dupont', type: 'RH', priority: 'low', stage: 'manager', date: '16/06', avatar: 'SD' },
    { id: 'WF-005', title: 'Audit sécurité incendie', requester: 'C. Blanc', type: 'Admin', priority: 'high', stage: 'cloture', date: '10/06', avatar: 'CB' },
    { id: 'WF-006', title: 'Recrutement dev senior', requester: 'L. Bernard', type: 'RH', priority: 'medium', stage: 'creation', date: '18/06', avatar: 'LB' },
  ]);

  stages: StageConfig[] = [
    { key: 'creation', label: 'Création', icon: 'pi-file-edit', color: 'text-slate-500', bgColor: 'bg-slate-100 dark:bg-slate-800', borderColor: 'border-slate-200 dark:border-slate-700', description: 'Demandes initiées' },
    { key: 'manager', label: 'Validation Manager', icon: 'pi-user', color: 'text-blue-500', bgColor: 'bg-blue-50 dark:bg-blue-500/10', borderColor: 'border-blue-200 dark:border-blue-500/20', description: 'En attente du manager' },
    { key: 'direction', label: 'Validation Direction', icon: 'pi-star', color: 'text-violet-500', bgColor: 'bg-violet-50 dark:bg-violet-500/10', borderColor: 'border-violet-200 dark:border-violet-500/20', description: 'Attente de la direction' },
    { key: 'cloture', label: 'Clôture', icon: 'pi-check-circle', color: 'text-emerald-500', bgColor: 'bg-emerald-50 dark:bg-emerald-500/10', borderColor: 'border-emerald-200 dark:border-emerald-500/20', description: 'Processus terminé' },
  ];

  selectedCard = signal<WorkflowCard | null>(null);
  animatingId = signal<string | null>(null);

  getCardsForStage(stage: Stage): WorkflowCard[] {
    return this.cards().filter(c => c.stage === stage);
  }

  getNextStage(stage: Stage): Stage | null {
    const order: Stage[] = ['creation', 'manager', 'direction', 'cloture'];
    const idx = order.indexOf(stage);
    return idx < order.length - 1 ? order[idx + 1] : null;
  }

  advanceCard(card: WorkflowCard, event: Event) {
    event.stopPropagation();
    const next = this.getNextStage(card.stage);
    if (!next) return;
    this.animatingId.set(card.id);
    setTimeout(() => {
      this.cards.update(list => list.map(c => c.id === card.id ? { ...c, stage: next } : c));
      this.animatingId.set(null);
    }, 300);
  }

  getTotalProgress(): number {
    const weights: Record<Stage, number> = { creation: 0, manager: 33, direction: 66, cloture: 100 };
    const total = this.cards().reduce((sum, c) => sum + weights[c.stage], 0);
    return Math.round(total / this.cards().length);
  }

  getPriorityClass(p: string): string {
    return { high: 'text-red-500 bg-red-50 dark:bg-red-500/10 border-red-200 dark:border-red-500/20', medium: 'text-amber-500 bg-amber-50 dark:bg-amber-500/10 border-amber-200 dark:border-amber-500/20', low: 'text-slate-400 bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700' }[p] ?? '';
  }
}
