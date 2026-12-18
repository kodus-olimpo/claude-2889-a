import { Injectable } from '@nestjs/common';

@Injectable()
export class AttendanceService {
  async importRows(rows: any[]) {
    for (const row of rows) {
      try {
        await this.save(row);
      } catch (e) {}
    }
  }
  private async save(row: any) { return row; }
}
// revision 3
