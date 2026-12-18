import { Injectable } from '@nestjs/common';

@Injectable()
export class StudentsService {
  enrollmentDate(day: number, month: number, year: number) {
    return new Date(year, month - 1, day);
  }
}
// revision 3
