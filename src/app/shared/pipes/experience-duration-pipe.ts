import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'experienceDuration'
})
export class ExperienceDurationPipe implements PipeTransform {

  transform(
    start: string | null,
    end: string | null = null
  ): string {

    if (!start) return '';

    const startDate = this.parseDate(start);
    const endDate = end
      ? this.parseDate(end)
      : new Date();

    let months =
      (endDate.getFullYear() - startDate.getFullYear()) * 12 +
      (endDate.getMonth() - startDate.getMonth());

    if (months < 0) return '';

    const years = Math.floor(months / 12);
    const remainingMonths = months % 12;

    if (years > 0 && remainingMonths > 0) {
      return `${years} an${years > 1 ? 's' : ''} ${remainingMonths} mois`;
    }

    if (years > 0) {
      return `${years} an${years > 1 ? 's' : ''}`;
    }

    return `${remainingMonths} mois`;
  }

  private parseDate(value: string): Date {
    const [month, year] = value.split('/').map(Number);
    return new Date(year, month - 1, 1);
  }
}
