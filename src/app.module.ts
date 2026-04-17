import { Module } from '@nestjs/common';
import { BookingModule } from './booking/booking.module.js';
import { CustomerModule } from './customer/customer.module.js';
import { TechnicianModule } from './technician/technician.module.js';
import { ServiceModule } from './service/service.module.js';
import { AvailabilityModule } from './availability/availability.module.js';
import { PrismaModule } from './prisma/prisma.module.js';
import { ConfigModule } from '@nestjs/config';

@Module({
  imports: [
    BookingModule,
    CustomerModule,
    TechnicianModule,
    ServiceModule,
    AvailabilityModule,
    PrismaModule,
    ConfigModule.forRoot({
      isGlobal: true,
    }),
  ],
})
export class AppModule {}
