import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Flight } from '../shared/Flight';
import { FlightBooking } from '../shared/FlightBooking';

@Injectable({ providedIn: 'root' })
export class BookFlightService {
  private readonly baseUrl = 'http://localhost:1020';

  constructor(private http: HttpClient) {}

  getAllFlights(): Observable<Flight[]> {
    return this.http.get<Flight[]>(`${this.baseUrl}/flights`);
  }

  bookFlight(booking: FlightBooking): Observable<FlightBooking> {
    return this.http.post<FlightBooking>(`${this.baseUrl}/bookings`, booking);
  }

  updateFlight(flight: Flight): Observable<Flight> {
    return this.http.patch<Flight>(`${this.baseUrl}/flights/${encodeURIComponent(flight.id)}`, {
      availableSeats: flight.availableSeats
    });
  }
}
