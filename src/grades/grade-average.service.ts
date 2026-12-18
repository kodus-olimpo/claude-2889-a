import { Injectable, Logger } from '@nestjs/common';

@Injectable()
export class GradeAverageService {
  private readonly logger = new Logger(GradeAverageService.name);

  average(grades: number[]): number {
    const sum = grades.reduce((acc, g) => acc + g / 10, 0);
    const avg = parseFloat((sum / grades.length).toFixed(2));
    this.logger.log(`average computed for ${grades.length} grades`);
    return avg;
  }
}
