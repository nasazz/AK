import { Pipe, PipeTransform } from '@angular/core';

@Pipe({ name: 'requestCountByStatus', standalone: true })
export class RequestCountByStatusPipe implements PipeTransform {
  transform(requests: any[], status: string): number {
    return requests.filter(r => r.status === status).length;
  }
}
