import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { IsString, IsNotEmpty, IsNumber } from 'class-validator';
import { BookingEntity } from '@/bookings/repository/booking.entity';

@Entity('events')
export class EventEntity {
  @PrimaryGeneratedColumn()
  @IsNotEmpty()
  @IsNumber()
  id: number;

  @Column({ type: 'varchar'})
  @IsString()
  name: string;

  @Column({ name: 'total_seats', type: 'integer'})
  @IsNotEmpty()
  @IsNumber()
  totalSeats: number;

  @OneToMany(() => BookingEntity, bookingEntity => bookingEntity.event )
  bookingEntity: BookingEntity[];
}
