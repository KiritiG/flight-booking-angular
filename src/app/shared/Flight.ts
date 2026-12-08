export interface Flight {
  id: string;
  flightId: string;
  availableSeats: number;
  fare: number;
  status: string;
  isCancelled?: boolean;
}
