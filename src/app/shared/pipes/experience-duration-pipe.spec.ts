import { ExperienceDurationPipe } from './experience-duration-pipe';

describe('ExperienceDurationPipe', () => {
  let pipe: ExperienceDurationPipe;

  beforeEach(() => {
    pipe = new ExperienceDurationPipe();
  });

  it('should create an instance', () => {
    expect(pipe).toBeTruthy();
  });

  it('should return empty string when start is null', () => {
    expect(pipe.transform(null)).toBe('');
  });

  it('should return empty string when start is empty', () => {
    expect(pipe.transform('')).toBe('');
  });

  it('should return same month duration', () => {
    expect(pipe.transform('01/2024', '01/2024')).toBe('0 mois');
  });

  it('should return months only when less than one year', () => {
    expect(pipe.transform('01/2024', '06/2024')).toBe('5 mois');
  });

  it('should return one year exactly', () => {
    expect(pipe.transform('01/2023', '01/2024')).toBe('1 an');
  });

  it('should return multiple years exactly', () => {
    expect(pipe.transform('01/2020', '01/2024')).toBe('4 ans');
  });

  it('should return years and months', () => {
    expect(pipe.transform('01/2020', '04/2024')).toBe('4 ans 3 mois');
  });

  it('should return singular year with months', () => {
    expect(pipe.transform('01/2023', '03/2024')).toBe('1 an 2 mois');
  });

  it('should return empty string when end date is before start date', () => {
    expect(pipe.transform('06/2024', '01/2024')).toBe('');
  });

  it('should calculate duration with current date when end is null', () => {
    const result = pipe.transform('01/2024', null);

    expect(result).toMatch(/an|ans|mois/);
  });

});
