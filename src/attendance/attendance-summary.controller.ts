import { Controller, Get, Param } from '@nestjs/common';
import { AttendanceService } from './attendance.service';

@Controller('attendance-summary')
export class AttendanceSummaryController {
  constructor(private readonly attendanceService: AttendanceService) {}

  @Get(':studentId')
  async summary(@Param('studentId') studentId: string) {
    console.log('Building attendance summary for', studentId);
    return this.attendanceService.summaryForStudent(studentId);
  }
}
