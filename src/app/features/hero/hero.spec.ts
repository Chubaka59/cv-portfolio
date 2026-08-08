import { ComponentFixture, TestBed } from '@angular/core/testing';
import { of } from 'rxjs';

import { Hero } from './hero';
import { PortfolioData } from '../../core/services/portfolio-data';
import { ProfileModel } from '../../models/profile.model';

describe('Hero', () => {
  let component: Hero;
  let fixture: ComponentFixture<Hero>;
  let portfolioDataSpy: jasmine.SpyObj<PortfolioData>;

  const mockProfile: ProfileModel = {
    name: 'John doe',
    title: 'Développeur Java / Angular',
    github: 'https://github.com/test',
    linkedin: 'https://linkedin.com/in/test',
    email: 'test@test.com',
    summary: 'Développeur full stack passionné par les applications modernes.',
    about: 'Spécialisé Java, Spring Boot et Angular.'
  };

  beforeEach(async () => {
    portfolioDataSpy = jasmine.createSpyObj('PortfolioData', [
      'getProfile'
    ]);

    await TestBed.configureTestingModule({
      imports: [Hero],
      providers: [
        {
          provide: PortfolioData,
          useValue: portfolioDataSpy
        }
      ]
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(Hero);
    component = fixture.componentInstance;
  });

  it('should create', () => {
    portfolioDataSpy.getProfile.and.returnValue(of(mockProfile));

    fixture.detectChanges();

    expect(component).toBeTruthy();
  });

  it('should initialize default values', () => {
    expect(component.profile).toBeNull();
    expect(component.loading).toBeTrue();
  });

  it('should load profile on init', () => {
    portfolioDataSpy.getProfile.and.returnValue(of(mockProfile));

    fixture.detectChanges(); // ngOnInit

    expect(portfolioDataSpy.getProfile).toHaveBeenCalled();
    expect(component.profile).toEqual(mockProfile);
    expect(component.loading).toBeFalse();
  });

  it('should handle null response', () => {
    portfolioDataSpy.getProfile.and.returnValue(of(null));

    fixture.detectChanges();

    expect(component.profile).toBeNull();
    expect(component.loading).toBeFalse();
  });
});
