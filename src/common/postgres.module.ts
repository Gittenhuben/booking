import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { configProvider } from '@/app.config.provider';
import { DatabaseLifecycleService } from './database-lifecycle.service';

import { BookingsController } from '@/bookings/bookings.controller';

import { BookingsService } from '@/bookings/bookings.service';

import { BookingEntity } from '@/bookings/repository/booking.entity';
import { EventEntity } from '@/events/repository/event.entity';

import { BookingRepository } from '@/bookings/repository/booking.repository';
import { EventRepository } from '@/events/repository/event.repository';


@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: configProvider.useValue.database.host,
      port: configProvider.useValue.database.port,
      username: configProvider.useValue.database.username,
      password: configProvider.useValue.database.password,
      database: configProvider.useValue.database.database,
      entities: [BookingEntity, EventEntity],
      synchronize: false,
      logging: configProvider.useValue.database.log
    }),
    TypeOrmModule.forFeature([BookingEntity, EventEntity])
  ],
  controllers: [BookingsController],
  providers: [
    DatabaseLifecycleService,
    BookingsService,
    BookingRepository,
    EventRepository
   ]
})
export class PostgresModule {}
