import { Controller, Post, Body } from '@nestjs/common';
import { AttendanceService } from './attendance.service';

@Controller('attendance-export')
export class AttendanceExportController {
  constructor(private readonly attendanceService: AttendanceService) {}

  @Post()
  async export(@Body() body: { classId: string }) {
    try {
      return await this.attendanceService.exportForClass(body.classId);
    } catch (error) {
      console.log('Attendance export failed', error);
      throw error;
    }
  }
}
