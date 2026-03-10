import { Controller, Post, Body, Get, Param, Patch, UseGuards, ParseUUIDPipe } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { BookingService } from './booking.service';
import { CreateBookingDto } from './dtos/create-booking.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../../common/decorators/roles.decorator';
import { UserRole } from '../users/enums/user-role.enum';

@ApiTags('Bookings')
@Controller('bookings')
@UseGuards(JwtAuthGuard, RolesGuard)
export class BookingController {
  constructor(private readonly bookingService: BookingService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new appointment' })
  @ApiResponse({ status: 201, description: 'Booking created successfully' })
  async create(@Body() dto: CreateBookingDto) {
    return this.bookingService.createBooking(dto);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get booking details' })
  async findOne(@Param('id', ParseUUIDPipe) id: string) {
    return this.bookingService.findByIdOrFail(id, { relations: ['barber', 'client', 'services'] });
  }

  @Patch(':id/complete')
  @Roles(UserRole.BARBER, UserRole.ADMIN)
  @ApiOperation({ summary: 'Mark booking as completed' })
  async complete(@Param('id', ParseUUIDPipe) id: string) {
    return this.bookingService.completeBooking(id);
  }
}