import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { CreateTechnicianDto } from './CreateTechnicianDto.js';
import { UpdateTechnicianDto } from './updateTechnicianDto.js';

@Injectable()
export class TechnicianService {
  constructor(private prisma: PrismaService) {}

  async create(dto: CreateTechnicianDto) {
    return this.prisma.technician.create({ data: dto });
  }

  async findall() {
    return this.prisma.technician.findMany({ orderBy: { name: 'asc' } });
  }

  async findOne(id: number) {
    const technician = await this.prisma.technician.findUnique({
      where: { id },
    });
    if (!technician) {
      throw new NotFoundException('Technician not found');
    }
    return technician;
  }

  async update(id: number, dto: UpdateTechnicianDto) {
    await this.findOne(id);
    return this.prisma.technician.update({
      where: { id },
      data: dto,
    });
  }

  async remove(id: number) {
    await this.findOne(id);
    return this.prisma.technician.delete({
      where: { id },
    });
  }
}
