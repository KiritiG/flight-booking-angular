import { Component, OnInit } from '@angular/core';
import { AbstractControl, FormBuilder, FormGroup, ValidationErrors, ValidatorFn, Validators } from '@angular/forms';
import { Flight } from '../shared/Flight';
import { FlightBooking } from '../shared/FlightBooking';
import { BookFlightService } from './book-flight.service';

const validateFlight: ValidatorFn = (control: AbstractControl): ValidationErrors | null => {
  const value = String(control.value ?? '');
  if (!value) return null;
  return /^[A-Z]{3}-[0-9]{3}$/.test(value) ? null : { invalidFlight: true };
};

@Component({
  selector: 'app-book-flight',
  templateUrl: './book-flight.component.html',
  styleUrls: ['./book-flight.component.css']
})
export class BookFlightComponent implements OnInit {
  bookingForm: FormGroup;
  flights: Flight[] = [];
  errorMessage = '';
  successMessage = '';
  isSubmitting = false;
  lastBookingId: number | string | null = null;

  constructor(private fb: FormBuilder, private flightService: BookFlightService) {
    this.bookingForm = this.fb.group({
      passengerName: ['', [Validators.required, Validators.minLength(2)]],
      noOfTickets: ['', [Validators.required, Validators.min(1), Validators.pattern(/^[0-9]+$/)]],
      flightId: ['', [Validators.required, validateFlight]]
    });
  }

  ngOnInit(): void {
    this.loadFlights();
  }

  get f() { return this.bookingForm.controls; }

  loadFlights(): void {
    this.flightService.getAllFlights().subscribe({
      next: flights => this.flights = flights,
      error: () => this.errorMessage = 'Unable to load flights. Please start the backend server.'
    });
  }

  book(): void {
    this.errorMessage = '';
    this.successMessage = '';
    this.lastBookingId = null;

    if (this.bookingForm.invalid) {
      this.bookingForm.markAllAsTouched();
      return;
    }

    const passengerName = String(this.f['passengerName'].value).trim();
    const noOfTickets = Number(this.f['noOfTickets'].value);
    const flightId = String(this.f['flightId'].value).trim().toUpperCase();

    const flight = this.flights.find(item => item.flightId === flightId);
    if (!flight) {
      this.errorMessage = 'Flight unavailable!';
      return;
    }
    if (flight.isCancelled === true || flight.status?.toUpperCase() === 'CANCELLED') {
      this.errorMessage = 'Flight cancelled!';
      return;
    }
    if (noOfTickets > flight.availableSeats) {
      this.errorMessage = 'Requested number of seats unavailable';
      return;
    }

    const amount = flight.fare * noOfTickets;
    const booking: FlightBooking = { passengerName, flightId, noOfTickets, amount };
    this.isSubmitting = true;

    this.flightService.bookFlight(booking).subscribe({
      next: response => {
        const updatedFlight = { ...flight, availableSeats: flight.availableSeats - noOfTickets };
        this.flightService.updateFlight(updatedFlight).subscribe({
          next: () => {
            this.successMessage = `Flight booking is successful with booking id ${response.id}`;
            this.lastBookingId = response.id ?? 'created';
            this.bookingForm.reset();
            this.loadFlights();
            this.isSubmitting = false;
          },
          error: () => {
            this.errorMessage = 'Booking was created, but available seats could not be updated. Please contact support.';
            this.isSubmitting = false;
          }
        });
      },
      error: () => {
        this.errorMessage = 'Unable to complete booking. Please try again.';
        this.isSubmitting = false;
      }
    });
  }
}
