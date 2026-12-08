import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { FlightBooking } from '../shared/FlightBooking';

@Injectable({ providedIn: 'root' })
export class ViewDetailsService {
  private readonly url = 'http://localhost:1020/bookings';

  constructor(private http: HttpClient) {}

  view(): Observable<FlightBooking[]> {
    return this.http.get<FlightBooking[]>(this.url);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.url}/${id}`);
  }
}
