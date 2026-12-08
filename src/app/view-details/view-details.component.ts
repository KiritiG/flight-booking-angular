import { Component, OnInit } from '@angular/core';
import { FlightBooking } from '../shared/FlightBooking';
import { ViewDetailsService } from './view-details.service';

@Component({
  selector: 'app-view-details',
  templateUrl: './view-details.component.html',
  styleUrls: ['./view-details.component.css']
})
export class ViewDetailsComponent implements OnInit {
  flightDetails: FlightBooking[] = [];
  successMessage = '';
  errorMessage = '';
  loading = false;

  constructor(private viewService: ViewDetailsService) {}

  ngOnInit(): void {
    this.loadBookings();
  }

  loadBookings(): void {
    this.loading = true;
    this.viewService.view().subscribe({
      next: details => {
        this.flightDetails = details;
        this.loading = false;
      },
      error: () => {
        this.errorMessage = 'Unable to retrieve booking details.';
        this.loading = false;
      }
    });
  }

  delete(id: number | undefined): void {
    if (id === undefined) return;
    this.successMessage = '';
    this.errorMessage = '';
    this.viewService.delete(id).subscribe({
      next: () => {
        this.flightDetails = this.flightDetails.filter(item => item.id !== id);
        this.successMessage = `Successfully deleted id: ${id}`;
      },
      error: () => this.errorMessage = 'Unable to delete this booking.'
    });
  }
}
