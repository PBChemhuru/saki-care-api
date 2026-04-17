import { Module } from '@nestjs/common';
import { ServiceService } from './service.service.js';
import { ServiceController } from './service.controller.js';

@Module({
  providers: [ServiceService],
  controllers: [ServiceController],
})
export class ServiceModule {}
