import { Entity, Column, ManyToOne, JoinColumn, ManyToMany, JoinTable, OneToOne, Index } from 'typeorm';
import { BaseEntity } from '../../../common/database/base.entity';
import { Barber } from '../../barbers/entities/barber.entity';
import { Client } from '../../clients/entities/client.entity';
import { Service } from '../../services/entities/service.entity';
import { BookingStatus } from '../enums/booking-status.enum';
import { Payment } from '../../payments/entities/payment.entity';
import { Commission } from '../../commissions/entities/commission.entity';

@Entity('bookings')
export class Booking extends BaseEntity {
  @Column({ name: 'barber_id' })
  @Index('idx_booking_barber')
  barberId: string;

  @ManyToOne(() => Barber, (barber) => barber.bookings)
  @JoinColumn({ name: 'barber_id' })
  barber: Barber;

  @Column({ name: 'client_id' })
  @Index('idx_booking_client')
  clientId: string;

  @ManyToOne(() => Client, (client) => client.bookings)
  @JoinColumn({ name: 'client_id' })
  client: Client;

  @Column({ name: 'start_time', type: 'timestamp' })
  @Index('idx_booking_start_time')
  startTime: Date;

  @Column({ name: 'end_time', type: 'timestamp' })
  endTime: Date;

  @Column({
    type: 'enum',
    enum: BookingStatus,
    default: BookingStatus.PENDING,
  })
  status: BookingStatus;

  @Column({ name: 'total_price', type: 'decimal', precision: 10, scale: 2 })
  totalPrice: number;

  @ManyToMany(() => Service, (service) => service.bookings)
  @JoinTable({
    name: 'booking_services',
    joinColumn: { name: 'booking_id', referencedColumnName: 'id' },
    inverseJoinColumn: { name: 'service_id', referencedColumnName: 'id' },
  })
  services: Service[];

  @OneToOne(() => Payment, (payment) => payment.booking)
  payment: Payment;

  @OneToOne(() => Commission, (commission) => commission.booking)
  commission: Commission;
}