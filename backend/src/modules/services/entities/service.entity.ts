import { Entity, Column, ManyToMany } from 'typeorm';
import { BaseEntity } from '../../../common/database/base.entity';
import { Booking } from '../../bookings/entities/booking.entity';

@Entity('services')
export class Service extends BaseEntity {
  @Column()
  name: string;

  @Column({ type: 'text', nullable: true })
  description: string | null;

  @Column({ type: 'int' }) // duration in minutes
  duration: number;

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  price: number;

  @Column()
  category: string;

  @ManyToMany(() => Booking, (booking) => booking.services)
  bookings: Booking[];
}