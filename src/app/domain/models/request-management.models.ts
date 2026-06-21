export type RequestStatus = 'pending' | 'approved' | 'rejected' | 'closed';
export type RequestType = 'immobilier' | 'RH' | 'maintenance' | 'service client' | 'administration';

export interface RequestItem {
    id: string;
    title: string;
    type: RequestType | string;
    status: RequestStatus;
    requester: string;
    date: Date;
}
