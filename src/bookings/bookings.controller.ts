import { Controller, Body, Post } from '@nestjs/common';
import { BookingsService } from './bookings.service';
import { BookingDto } from './booking.dto'

@Controller('/bookings/reserve')
export class BookingsController {
  constructor(private readonly bookingsService: BookingsService) {}

  @Post()
  create(@Body() bookingDto: BookingDto) {
    return this.bookingsService.processBooking(bookingDto);
  }
}
