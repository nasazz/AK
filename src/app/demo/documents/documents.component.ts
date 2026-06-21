import { Component, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

type DocView = 'library' | 'upload' | 'validation';

interface Doc {
  id: string;
  name: string;
  category: string;
  size: string;
  date: string;
  status: 'validated' | 'pending' | 'rejected';
  type: 'pdf' | 'word' | 'excel' | 'image';
  author: string;
}

@Component({
  selector: 'app-documents',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './documents.component.html',
  styleUrl: './documents.component.scss'
})
export class DocumentsComponent {
  currentView = signal<DocView>('library');
  searchTerm = signal('');
  filterCategory = signal('all');
  isDragging = signal(false);
  uploadProgress = signal(0);
  uploadDone = signal(false);
  selectedDoc = signal<Doc | null>(null);
  validationComment = signal('');

  categories = ['Immobilier', 'RH', 'Juridique', 'Finance', 'Qualité', 'Technique'];

  docs = signal<Doc[]>([
    { id: 'DOC-001', name: 'Contrat de bail — Tour Montparnasse', category: 'Immobilier', size: '2.4 Mo', date: '18/06/2026', status: 'pending', type: 'pdf', author: 'T. Petit' },
    { id: 'DOC-002', name: 'Rapport RH Q2 2026', category: 'RH', size: '1.1 Mo', date: '15/06/2026', status: 'validated', type: 'word', author: 'S. Dupont' },
    { id: 'DOC-003', name: 'Audit sécurité incendie', category: 'Qualité', size: '3.8 Mo', date: '12/06/2026', status: 'validated', type: 'pdf', author: 'A. Martin' },
    { id: 'DOC-004', name: 'Procédure onboarding 2026', category: 'RH', size: '850 Ko', date: '10/06/2026', status: 'pending', type: 'word', author: 'L. Bernard' },
    { id: 'DOC-005', name: 'Bilan financier S1 2026', category: 'Finance', size: '4.2 Mo', date: '08/06/2026', status: 'rejected', type: 'excel', author: 'P. Moreau' },
    { id: 'DOC-006', name: 'Plan maintenance préventive', category: 'Technique', size: '1.5 Mo', date: '05/06/2026', status: 'validated', type: 'pdf', author: 'C. Blanc' },
    { id: 'DOC-007', name: 'Avenant contrat fournisseur IT', category: 'Juridique', size: '980 Ko', date: '02/06/2026', status: 'pending', type: 'pdf', author: 'T. Petit' },
  ]);

  filteredDocs = computed(() => {
    let list = this.docs();
    if (this.filterCategory() !== 'all') list = list.filter(d => d.category === this.filterCategory());
    const term = this.searchTerm().toLowerCase();
    if (term) list = list.filter(d => d.name.toLowerCase().includes(term) || d.author.toLowerCase().includes(term));
    return list;
  });

  pendingDocs = computed(() => this.docs().filter(d => d.status === 'pending'));
  validatedDocs = computed(() => this.docs().filter(d => d.status === 'validated'));

  getTypeIcon(type: string): { icon: string; color: string } {
    return { pdf: { icon: 'pi-file-pdf', color: 'text-red-500' }, word: { icon: 'pi-file-word', color: 'text-blue-500' }, excel: { icon: 'pi-file-excel', color: 'text-emerald-500' }, image: { icon: 'pi-image', color: 'text-violet-500' } }[type] ?? { icon: 'pi-file', color: 'text-slate-400' };
  }

  getStatusClass(s: string): string {
    return { validated: 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-500/10 dark:text-emerald-400 dark:border-emerald-500/20', pending: 'bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-500/10 dark:text-amber-400 dark:border-amber-500/20', rejected: 'bg-red-50 text-red-700 border-red-200 dark:bg-red-500/10 dark:text-red-400 dark:border-red-500/20' }[s] ?? '';
  }

  getStatusLabel(s: string): string {
    return { validated: 'Validé', pending: 'En attente', rejected: 'Rejeté' }[s] ?? s;
  }

  simulateUpload() {
    this.uploadProgress.set(0);
    this.uploadDone.set(false);
    const interval = setInterval(() => {
      this.uploadProgress.update(v => {
        if (v >= 100) {
          clearInterval(interval);
          this.uploadDone.set(true);
          // Add doc to list after upload
          setTimeout(() => {
            this.docs.update(list => [{
              id: `DOC-00${list.length + 1}`,
              name: 'Nouveau document déposé',
              category: 'RH',
              size: '1.2 Mo',
              date: new Date().toLocaleDateString('fr-FR'),
              status: 'pending',
              type: 'pdf',
              author: 'John Doe',
            }, ...list]);
            this.currentView.set('library');
            this.uploadProgress.set(0);
            this.uploadDone.set(false);
          }, 1200);
          return 100;
        }
        return v + 5;
      });
    }, 80);
  }

  approveDoc(id: string) {
    this.docs.update(list => list.map(d => d.id === id ? { ...d, status: 'validated' as any } : d));
  }

  rejectDoc(id: string) {
    this.docs.update(list => list.map(d => d.id === id ? { ...d, status: 'rejected' as any } : d));
  }
}
