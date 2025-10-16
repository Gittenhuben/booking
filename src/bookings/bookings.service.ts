import {
  Injectable,
  BadRequestException,
  InternalServerErrorException
} from '@nestjs/common';
import { InjectEntityManager, InjectRepository } from '@nestjs/typeorm';
import { EntityManager } from 'typeorm';
import { BookingRepository } from '@/bookings/repository/booking.repository';
import { EventRepository } from '@/events/repository/event.repository';
import { BookingDto, BookingResponseDto } from './booking.dto';


@Injectable()
export class BookingsService {
  constructor(
    @InjectRepository(BookingRepository) private readonly bookingRepository: BookingRepository,
    @InjectRepository(EventRepository) private readonly eventRepository: EventRepository,
    @InjectEntityManager() private readonly entityManager: EntityManager
  ) {}

  async processBooking(bookingDto: BookingDto): Promise<BookingResponseDto> {
    const user = bookingDto.user_id;
    const eventId = bookingDto.event_id;

    if (!eventId || !user) {
      throw new BadRequestException('Отсутствует необходимый параметр');
    }

    const event = await this.eventRepository.getEventById(bookingDto.event_id);
    if (!event) {
      throw new BadRequestException('Мероприятие не найдено');
    }

    const date = new Date();

    return this.entityManager.transaction(async (transactionEntityManager) => {
      const bookingRepo = transactionEntityManager.withRepository(this.bookingRepository);

      const alreadyBookedCount = await bookingRepo.getBookingsCountByEvent(eventId);
      if (alreadyBookedCount >= event.totalSeats) {
        throw new BadRequestException('Все места уже забронированы');
      }

      const alreadyBookedUser = await bookingRepo.getBookingsCountByEventAndUser(eventId, user);
      if (alreadyBookedUser > 0) {
        throw new BadRequestException(`Участник ${user} уже забронирован`);
      }

      const bookingResult = await bookingRepo.createBooking(
        eventId, user, date, transactionEntityManager
      );

      if (!bookingResult) {
        throw new InternalServerErrorException('Ошибка записи бронирования');
      }

      return bookingResult
    });
  }
}
