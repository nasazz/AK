import { Component, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RequestCountByStatusPipe } from './request-count.pipe';

type View = 'list' | 'create' | 'validation' | 'history';

interface Request {
  id: string;
  title: string;
  type: string;
  requester: string;
  department: string;
  date: string;
  status: 'pending' | 'approved' | 'rejected' | 'in_review';
  priority: 'high' | 'medium' | 'low';
  description: string;
}

interface HistoryEntry {
  action: string;
  actor: string;
  role: string;
  date: string;
  comment: string;
  status: string;
}

@Component({
  selector: 'app-requests',
  standalone: true,
  imports: [CommonModule, FormsModule, RequestCountByStatusPipe],
  templateUrl: './requests.component.html',
  styleUrl: './requests.component.scss'
})
export class RequestsComponent {
  currentView = signal<View>('list');
  activeStep = signal(0);
  searchTerm = signal('');
  filterStatus = signal('all');
  validationComment = signal('');
  selectedRequest = signal<Request | null>(null);

  newRequest = {
    title: '',
    type: '',
    department: '',
    priority: 'medium',
    description: '',
    requester: 'John Doe',
  };

  requestTypes = ['Maintenance', 'RH', 'Immobilier', 'Administration', 'Service Client', 'Juridique'];
  departments = ['Direction Générale', 'Ressources Humaines', 'Technique', 'Commercial', 'Finance', 'IT'];
  steps = ['Informations', 'Détails', 'Confirmation'];

  requests = signal<Request[]>([
    { id: 'REQ-127', title: 'Remplacement climatisation Bureau 3', type: 'Maintenance', requester: 'A. Martin', department: 'Technique', date: '18/06/2026', status: 'pending', priority: 'high', description: 'La climatisation du bureau 3 est en panne depuis 3 jours. Intervention urgente requise.' },
    { id: 'REQ-126', title: 'Onboarding — M. Faure', type: 'RH', requester: 'S. Dupont', department: 'RH', date: '17/06/2026', status: 'approved', priority: 'medium', description: 'Préparation complète pour l\'arrivée de M. Faure le 25/06.' },
    { id: 'REQ-125', title: 'Accès locaux Zone B', type: 'Immobilier', requester: 'L. Bernard', department: 'Commercial', date: '15/06/2026', status: 'in_review', priority: 'medium', description: 'Besoin d\'accès permanent au bâtiment B pour l\'équipe commerciale.' },
    { id: 'REQ-124', title: 'Mise à jour logiciel ERP', type: 'IT', requester: 'P. Moreau', department: 'IT', date: '14/06/2026', status: 'rejected', priority: 'low', description: 'Mise à jour vers la version 12.3 de l\'ERP.' },
    { id: 'REQ-123', title: 'Formation sécurité incendie', type: 'Administration', requester: 'C. Blanc', department: 'Direction Générale', date: '12/06/2026', status: 'approved', priority: 'high', description: 'Formation obligatoire annuelle pour tous les employés.' },
    { id: 'REQ-122', title: 'Renouvellement contrat bail', type: 'Juridique', requester: 'T. Petit', department: 'Finance', date: '10/06/2026', status: 'pending', priority: 'high', description: 'Renouvellement du bail pour les bureaux principaux - échéance 30/09.' },
  ]);

  history: HistoryEntry[] = [
    { action: 'Demande soumise', actor: 'A. Martin', role: 'Employé', date: '18/06/2026 09:15', comment: '', status: 'submitted' },
    { action: 'Réception confirmée', actor: 'Système', role: 'Automatique', date: '18/06/2026 09:15', comment: 'Attribution automatique au gestionnaire', status: 'received' },
    { action: 'En cours d\'examen', actor: 'S. Dupont', role: 'Manager', date: '18/06/2026 10:30', comment: 'Je regarde ça en priorité.', status: 'in_review' },
    { action: 'Approuvée — Manager', actor: 'S. Dupont', role: 'Manager RH', date: '17/06/2026 14:00', comment: 'Dossier complet, je valide.', status: 'approved' },
    { action: 'Transmise à la Direction', actor: 'Système', role: 'Automatique', date: '17/06/2026 14:01', comment: '', status: 'forwarded' },
  ];

  filteredRequests = computed(() => {
    let list = this.requests();
    if (this.filterStatus() !== 'all') list = list.filter(r => r.status === this.filterStatus());
    const term = this.searchTerm().toLowerCase();
    if (term) list = list.filter(r => r.title.toLowerCase().includes(term) || r.requester.toLowerCase().includes(term) || r.type.toLowerCase().includes(term));
    return list;
  });

  getStatusLabel(s: string): string {
    return { pending: 'En attente', approved: 'Approuvé', rejected: 'Rejeté', in_review: 'En examen' }[s] ?? s;
  }

  getStatusClass(s: string): string {
    return {
      pending: 'bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-500/10 dark:text-amber-400 dark:border-amber-500/20',
      approved: 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-500/10 dark:text-emerald-400 dark:border-emerald-500/20',
      rejected: 'bg-red-50 text-red-700 border-red-200 dark:bg-red-500/10 dark:text-red-400 dark:border-red-500/20',
      in_review: 'bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-500/10 dark:text-blue-400 dark:border-blue-500/20',
    }[s] ?? '';
  }

  getPriorityClass(p: string): string {
    return { high: 'text-red-500', medium: 'text-amber-500', low: 'text-slate-400' }[p] ?? '';
  }

  getHistoryStatusClass(s: string): string {
    return {
      approved: 'bg-emerald-500',
      rejected: 'bg-red-500',
      submitted: 'bg-indigo-500',
      received: 'bg-slate-400',
      in_review: 'bg-blue-500',
      forwarded: 'bg-violet-500'
    }[s] ?? 'bg-slate-400';
  }

  selectRequest(r: Request) {
    this.selectedRequest.set(r);
    this.currentView.set('validation');
  }

  nextStep() { if (this.activeStep() < 2) this.activeStep.update(v => v + 1); }
  prevStep() { if (this.activeStep() > 0) this.activeStep.update(v => v - 1); }

  submitRequest() {
    const newReq: Request = {
      id: `REQ-${128 + this.requests().length}`,
      title: this.newRequest.title || 'Nouvelle demande',
      type: this.newRequest.type || 'Administration',
      requester: this.newRequest.requester,
      department: this.newRequest.department || 'Direction Générale',
      date: new Date().toLocaleDateString('fr-FR'),
      status: 'pending',
      priority: this.newRequest.priority as any,
      description: this.newRequest.description,
    };
    this.requests.update(list => [newReq, ...list]);
    this.currentView.set('list');
    this.activeStep.set(0);
    this.newRequest = { title: '', type: '', department: '', priority: 'medium', description: '', requester: 'John Doe' };
  }

  approve() {
    if (!this.selectedRequest()) return;
    this.requests.update(list => list.map(r => r.id === this.selectedRequest()!.id ? { ...r, status: 'approved' as any } : r));
    this.currentView.set('list');
  }

  reject() {
    if (!this.selectedRequest()) return;
    this.requests.update(list => list.map(r => r.id === this.selectedRequest()!.id ? { ...r, status: 'rejected' as any } : r));
    this.currentView.set('list');
  }
}
