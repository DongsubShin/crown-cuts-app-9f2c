import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Commission } from './entities/commission.entity';
import { Booking } from '../bookings/entities/booking.entity';

@Injectable()
export class CommissionService {
  constructor(
    @InjectRepository(Commission)
    private readonly commissionRepo: Repository<Commission>,
  ) {}

  async calculateForBooking(booking: Booking): Promise<Commission> {
    const rate = 0.40; // 40% standard commission
    const amount = Number(booking.totalPrice) * rate;

    const commission = this.commissionRepo.create({
      barberId: booking.barberId,
      bookingId: booking.id,
      amount,
      rate,
    });

    return this.commissionRepo.save(commission);
  }
}