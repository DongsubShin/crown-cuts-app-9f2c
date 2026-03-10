import { Injectable, BadRequestException, ConflictException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, Between } from 'typeorm';
import { BaseService } from '../../common/base/base.service';
import { Booking } from './entities/booking.entity';
import { CreateBookingDto } from './dtos/create-booking.dto';
import { BookingStatus } from './enums/booking-status.enum';

@Injectable()
export class BookingService extends BaseService<Booking> {
  constructor(
    @InjectRepository(Booking)
    private readonly bookingRepository: Repository<Booking>,
  ) {
    super(bookingRepository, 'Booking');
  }

  async createBooking(dto: CreateBookingDto): Promise<Booking> {
    // 1. Check Barber Availability
    const endTime = new Date(dto.startTime);
    endTime.setMinutes(endTime.getMinutes() + 45); // Default duration logic

    const conflict = await this.bookingRepository.findOne({
      where: {
        barberId: dto.barberId,
        status: BookingStatus.CONFIRMED,
        startTime: Between(dto.startTime, endTime),
      },
    });

    if (conflict) {
      throw new ConflictException('Barber is already booked for this time slot');
    }

    // 2. Create Booking
    const booking = this.bookingRepository.create({
      ...dto,
      endTime,
      status: BookingStatus.PENDING,
    });

    return this.bookingRepository.save(booking);
  }

  async completeBooking(id: string): Promise<Booking> {
    const booking = await this.findByIdOrFail(id);
    booking.status = BookingStatus.COMPLETED;
    return this.bookingRepository.save(booking);
  }
}