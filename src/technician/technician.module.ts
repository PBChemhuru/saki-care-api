import { Module } from '@nestjs/common';
import { TechnicianService } from './technician.service.js';
import { TechnicianController } from './technician.controller.js';

@Module({
  providers: [TechnicianService],
  controllers: [TechnicianController],
})
export class TechnicianModule {}
