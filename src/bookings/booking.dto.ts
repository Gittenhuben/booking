export class BookingDto {
  event_id: number;
  user_id: string;
}

export class BookingResponseDto {
  id: number;
  eventId: number;
  userId: string;
  createdAt: Date;
}
