import { IsUUID, IsDate, IsArray, IsNotEmpty, IsNumber, Min } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateBookingDto {
  @ApiProperty({ example: 'uuid-barber' })
  @IsUUID()
  @IsNotEmpty()
  barberId: string;

  @ApiProperty({ example: 'uuid-client' })
  @IsUUID()
  @IsNotEmpty()
  clientId: string;

  @ApiProperty({ example: '2023-12-25T10:00:00Z' })
  @IsDate()
  startTime: Date;

  @ApiProperty({ type: [String], example: ['uuid-service-1'] })
  @IsArray()
  @IsUUID('4', { each: true })
  serviceIds: string[];

  @ApiProperty({ example: 50.00 })
  @IsNumber()
  @Min(0)
  totalPrice: number;
}