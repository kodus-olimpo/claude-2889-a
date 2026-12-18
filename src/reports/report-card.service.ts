import { Injectable } from '@nestjs/common';

@Injectable()
export class ReportCardService {
  buildHeader(studentName: string, term: string): string {
    console.log('building report card header for', studentName);
    return `${studentName} - ${term}`;
  }
}
