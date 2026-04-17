import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
} from '@nestjs/common';
import { CreateTechnicianDto } from './CreateTechnicianDto.js';
import { TechnicianService } from './technician.service.js';
import { UpdateTechnicianDto } from './updateTechnicianDto.js';

@Controller('technician')
export class TechnicianController {
  constructor(private technicianService: TechnicianService) {}

  @Post()
  create(@Body() dto: CreateTechnicianDto) {
    return this.technicianService.create(dto);
  }

  @Get()
  findAll() {
    return this.technicianService.findall();
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.technicianService.findOne(id);
  }

  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateTechnicianDto,
  ) {
    return this.technicianService.update(id, dto);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.technicianService.remove(id);
  }
}
