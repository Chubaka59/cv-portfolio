import { ExperienceDatePipe } from './experience-date-pipe';

describe('ExperienceDatePipe', () => {
  let pipe: ExperienceDatePipe;

  beforeEach(() => {
    pipe = new ExperienceDatePipe();
  });

  it('should create an instance', () => {
    expect(pipe).toBeTruthy();
  });

  it('should return "Présent" when value is null', () => {
    expect(pipe.transform(null)).toBe('Présent');
  });

  it('should return "Présent" when value is empty', () => {
    expect(pipe.transform('')).toBe('Présent');
  });

  it('should format January correctly', () => {
    expect(pipe.transform('01/2023')).toBe('Jan. 2023');
  });

  it('should format February correctly', () => {
    expect(pipe.transform('02/2024')).toBe('Fév. 2024');
  });

  it('should format July correctly', () => {
    expect(pipe.transform('07/2023')).toBe('Juil. 2023');
  });

  it('should format August correctly', () => {
    expect(pipe.transform('08/2022')).toBe('Août 2022');
  });

  it('should format December correctly', () => {
    expect(pipe.transform('12/2025')).toBe('Déc. 2025');
  });

  it('should handle single digit month if provided', () => {
    expect(pipe.transform('7/2023')).toBe('Juil. 2023');
  });

});
