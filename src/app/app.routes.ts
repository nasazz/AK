import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path: '',
        loadComponent: () => import('./features/landing/landing-page/landing-page.component').then(m => m.LandingPageComponent)
    },
    {
        path: 'demo',
        loadComponent: () => import('./demo/demo-shell/demo-shell.component').then(m => m.DemoShellComponent),
        children: [
            { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
            {
                path: 'dashboard',
                loadComponent: () => import('./demo/dashboard/dashboard.component').then(m => m.DashboardComponent)
            },
            {
                path: 'requests',
                loadComponent: () => import('./demo/requests/requests.component').then(m => m.RequestsComponent)
            },
            {
                path: 'workflow',
                loadComponent: () => import('./demo/workflow/workflow.component').then(m => m.WorkflowComponent)
            },
            {
                path: 'documents',
                loadComponent: () => import('./demo/documents/documents.component').then(m => m.DocumentsComponent)
            }
        ]
    },
    {
        path: '**',
        redirectTo: ''
    }
];
