import { patchState, signalStore, withMethods, withState } from '@ngrx/signals';
import { RequestItem, RequestStatus } from '../../domain/models/request-management.models';

export interface RequestState {
  requests: RequestItem[];
  currentView: 'list' | 'create' | 'validation' | 'history';
  selectedRequest: RequestItem | null;
}

const initialState: RequestState = {
  requests: [
    { id: 'REQ-001', title: 'Office Chair Replacement', type: 'maintenance', status: 'pending', requester: 'John Doe', date: new Date('2026-06-17') },
    { id: 'REQ-002', title: 'New Employee Setup', type: 'RH', status: 'approved', requester: 'Jane Smith', date: new Date('2026-06-15') },
    { id: 'REQ-003', title: 'Client Access Request', type: 'administration', status: 'rejected', requester: 'Bob Wilson', date: new Date('2026-06-10') }
  ],
  currentView: 'list',
  selectedRequest: null
};

export const RequestStore = signalStore(
  { providedIn: 'root' },
  withState(initialState),
  withMethods((store) => ({
    setView(view: 'list' | 'create' | 'validation' | 'history') {
      patchState(store, { currentView: view });
    },
    selectRequest(request: RequestItem) {
      patchState(store, { selectedRequest: request });
    },
    addRequest(request: Omit<RequestItem, 'id' | 'date' | 'status'>) {
      const newReq: RequestItem = {
        ...request,
        id: `REQ-00${store.requests().length + 1}`,
        date: new Date(),
        status: 'pending'
      };
      patchState(store, { requests: [...store.requests(), newReq], currentView: 'list' });
    },
    updateRequestStatus(id: string, status: RequestStatus) {
      const updated = store.requests().map(r => r.id === id ? { ...r, status } : r);
      patchState(store, { requests: updated, currentView: 'list', selectedRequest: null });
    }
  }))
);
