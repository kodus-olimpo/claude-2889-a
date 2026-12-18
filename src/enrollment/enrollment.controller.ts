import { Controller, Get, Param } from '@nestjs/common';
import { getRepository } from 'typeorm';
import { Enrollment } from './enrollment.entity';

@Controller('enrollments')
export class EnrollmentController {
  @Get(':id')
  async find(@Param('id') id: string) {
    console.log('finding enrollment', id);
    const repo = getRepository(Enrollment);
    return repo.findOne({ where: { id } });
  }
}
// revision 2
