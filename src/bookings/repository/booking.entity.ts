import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { IsString, IsNotEmpty, IsNumber } from 'class-validator';
import { EventEntity } from '@/events/repository/event.entity';

@Entity('bookings')
export class BookingEntity {
  @PrimaryGeneratedColumn()
  @IsNotEmpty()
  @IsNumber()
  id: number;

  @ManyToOne(() => EventEntity, event => event.id)
  @JoinColumn({ name: 'event_id', referencedColumnName: 'id' })
  event: EventEntity;

  @Column({ name: 'user_id', type: 'varchar'})
  @IsString()
  userId: string;

  @Column({ name: 'created_at', type: 'timestamp'})
  @IsNotEmpty()
  @IsNumber()
  createdAt: Date;
}
