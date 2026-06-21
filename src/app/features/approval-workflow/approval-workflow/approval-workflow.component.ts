import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TimelineModule } from 'primeng/timeline';
import { ButtonModule } from 'primeng/button';
import { TagModule } from 'primeng/tag';

interface WorkflowEvent {
  status: string;
  date: string;
  icon: string;
  color: string;
  description: string;
  actor: string;
}

@Component({
  selector: 'app-approval-workflow',
  standalone: true,
  imports: [CommonModule, TimelineModule, ButtonModule, TagModule],
  templateUrl: './approval-workflow.component.html',
  styleUrl: './approval-workflow.component.scss'
})
export class ApprovalWorkflowComponent {
  events: WorkflowEvent[];

  constructor() {
    this.events = [
      { status: 'Création', date: '15/10/2026 10:00', icon: 'pi pi-file-edit', color: '#94a3b8', description: 'Demande de congés', actor: 'Employé' },
      { status: 'Validation Manager', date: '15/10/2026 14:30', icon: 'pi pi-user', color: '#3b82f6', description: 'Approuvé par le manager direct', actor: 'Manager' },
      { status: 'Validation Direction', date: '16/10/2026 09:15', icon: 'pi pi-star', color: '#8b5cf6', description: 'En attente de validation', actor: 'Directeur RH' },
      { status: 'Clôture', date: '---', icon: 'pi pi-check', color: '#cbd5e1', description: 'Processus terminé', actor: 'Système' }
    ];
  }

  approveNext() {
    // Mock progression
    this.events[2].color = '#10b981';
    this.events[2].description = 'Validé par la direction';
    this.events[2].date = new Date().toLocaleString();
    
    this.events[3].color = '#10b981';
    this.events[3].date = new Date().toLocaleString();
    
    this.events = [...this.events]; // Trigger change detection
  }
}
