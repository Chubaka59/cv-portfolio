import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'experienceDate'
})
export class ExperienceDatePipe implements PipeTransform {

  transform(value: string | null): string {

    if (!value) return 'Maintenant';

    const [month, year] = value.split('/');

    const months = [
      'Jan.',
      'Fév.',
      'Mars',
      'Avr.',
      'Mai',
      'Juin',
      'Juil.',
      'Août',
      'Sept.',
      'Oct.',
      'Nov.',
      'Déc.'
    ];

    return `${months[+month - 1]} ${year}`;
  }
}
