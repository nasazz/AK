import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { TagModule } from 'primeng/tag';

@Component({
  selector: 'app-document-management',
  standalone: true,
  imports: [CommonModule, FormsModule, TableModule, ButtonModule, InputTextModule, TagModule],
  templateUrl: './document-management.component.html',
  styleUrl: './document-management.component.scss'
})
export class DocumentManagementComponent {
  documents = [
    { id: 'DOC-101', name: 'Contrat Bail Commercial', type: 'Immobilier', size: '2.4 MB', status: 'validé', date: '12/06/2026' },
    { id: 'DOC-102', name: 'Règlement Intérieur', type: 'RH', size: '850 KB', status: 'en révision', date: '15/06/2026' },
    { id: 'DOC-103', name: 'Politique Qualité Q3', type: 'Qualité', size: '1.2 MB', status: 'brouillon', date: '17/06/2026' },
    { id: 'DOC-104', name: 'Rapport Maintenance', type: 'Maintenance', size: '4.1 MB', status: 'validé', date: '18/06/2026' }
  ];

  searchTerm: string = '';

  getSeverity(status: string) {
    switch (status) {
      case 'validé': return 'success';
      case 'en révision': return 'warning';
      case 'brouillon': return 'info';
      default: return 'info';
    }
  }

  get filteredDocs() {
    if (!this.searchTerm) return this.documents;
    const lower = this.searchTerm.toLowerCase();
    return this.documents.filter(d => d.name.toLowerCase().includes(lower) || d.type.toLowerCase().includes(lower));
  }
}
