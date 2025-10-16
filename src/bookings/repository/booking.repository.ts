import { Injectable } from '@nestjs/common';
import { InjectEntityManager } from '@nestjs/typeorm';
import { Repository, EntityManager } from 'typeorm';
import { BookingResponseDto } from '../booking.dto';
import { BookingEntity } from './booking.entity';


@Injectable()
export class BookingRepository extends Repository<BookingEntity> {
  constructor(
    @InjectEntityManager() private readonly entityManager: EntityManager
  ) {
    super(BookingEntity, entityManager);
  }

  async createBooking(
    eventId: number,
    userId: string,
    createdAt: Date,
    transactionManager?: EntityManager
  ): Promise<BookingResponseDto> {
    const manager = transactionManager || this.entityManager;
    
    const booking = manager.create(BookingEntity, {
      event: {id: eventId},
      userId,
      createdAt
    });

    const response = await manager.save(booking)
    return {
      id: response.id,
      eventId: response.event.id,
      userId: response.userId,
      createdAt: response.createdAt
    }
  }

  async getBookingsCountByEvent(
    eventId: number,
    transactionManager?: EntityManager
  ): Promise<number> {
    const manager = transactionManager || this.entityManager;
    const count = await manager
      .createQueryBuilder(BookingEntity, 'booking')
      .where('booking.event_id = :eventId', { eventId })
      .getCount();
    return count;
  }

  async getBookingsCountByEventAndUser(
    eventId: number,
    userId: string,
    transactionManager?: EntityManager
  ): Promise<number> {
    const manager = transactionManager || this.entityManager;
    const count = await manager
      .createQueryBuilder(BookingEntity, 'booking')
      .where('booking.event_id = :eventId', { eventId })
      .andWhere('booking.user_id = :userId', { userId })
      .getCount();
    return count;
  }
}
