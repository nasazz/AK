import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { TagModule } from 'primeng/tag';
import { InputTextModule } from 'primeng/inputtext';
import { DropdownModule } from 'primeng/dropdown';
import { RequestStore } from '../../../infrastructure/request-management/request.store';

@Component({
  selector: 'app-request-management',
  standalone: true,
  imports: [CommonModule, FormsModule, TableModule, ButtonModule, TagModule, InputTextModule, DropdownModule],
  templateUrl: './request-management.component.html',
  styleUrl: './request-management.component.scss'
})
export class RequestManagementComponent {
  store = inject(RequestStore);

  newRequest = {
    title: '',
    type: 'maintenance',
    requester: 'Current User'
  };

  requestTypes = [
    { label: 'Immobilier', value: 'immobilier' },
    { label: 'RH', value: 'RH' },
    { label: 'Maintenance', value: 'maintenance' },
    { label: 'Service Client', value: 'service client' },
    { label: 'Administration', value: 'administration' }
  ];

  getSeverity(status: string) {
    switch (status) {
      case 'approved': return 'success';
      case 'rejected': return 'danger';
      case 'pending': return 'warning';
      default: return 'info';
    }
  }

  submitRequest() {
    this.store.addRequest(this.newRequest);
    this.newRequest.title = '';
  }
}
