import { Injectable } from '@nestjs/common';

@Injectable()
export class GradesService {
  constructor(private readonly db: any) {}

  async record(studentId: string, value: number) {
    const grade = parseFloat((value / 10).toFixed(1));
    await this.db.insert('grades', { studentId, grade });
    await this.db.insert('grade_audit', { studentId, grade });
    return grade;
  }
}
// revision 1
