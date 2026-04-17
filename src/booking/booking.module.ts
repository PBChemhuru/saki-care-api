import { Module } from '@nestjs/common';
import { BookingService } from './booking.service.js';
import { BookingController } from './booking.controller.js';
import { PrismaService } from '../prisma/prisma.service.js';

@Module({
  providers: [BookingService, PrismaService],
  controllers: [BookingController],
})
export class BookingModule {}
