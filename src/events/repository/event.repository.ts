import { Injectable } from '@nestjs/common';
import { InjectEntityManager } from '@nestjs/typeorm';
import { Repository, EntityManager } from 'typeorm';
import { EventDto } from '../event.dto';
import { EventEntity } from './event.entity';

@Injectable()
export class EventRepository extends Repository<EventEntity> {
  constructor(
    @InjectEntityManager() private readonly entityManager: EntityManager
  ) {
    super(EventEntity, entityManager);
  }

  async getEventById(eventId: number, transactionManager?: EntityManager): Promise<EventDto | null> {
    const manager = transactionManager || this.entityManager;
    const event = await manager.findOne(EventEntity, {
      where: { id: eventId }
    });
    if (event) {
      return event;
    }
    return null;
  }
}