import { ComponentFixture, TestBed } from '@angular/core/testing';
import { of } from 'rxjs';

import { Experience } from './experience';
import { PortfolioData } from '../../core/services/portfolio-data';
import { ExperienceModel } from '../../models/experience.model';

describe('Experience', () => {
  let component: Experience;
  let fixture: ComponentFixture<Experience>;
  let portfolioDataSpy: jasmine.SpyObj<PortfolioData>;

  const mockExperiences: ExperienceModel[] = [
    {
      company: 'Microsoft',
      role: 'Développeur',
      location: 'San Francisco',
      start: '07/2023',
      end: null,
      description: [
        'Analyse application existante',
        'Développement nouvelles fonctionnalités'
      ],
      techs: ['Java', 'Angular', 'Scrum']
    },
    {
      company: 'Apple',
      role: 'Service Desk Analyst',
      location: 'New York',
      start: '07/2018',
      end: '08/2022',
      description: [
        'Support technique niveau 2',
        'Administration systèmes'
      ],
      techs: ['Active Directory', 'Citrix']
    }
  ];

  beforeEach(async () => {
    portfolioDataSpy = jasmine.createSpyObj('PortfolioData', [
      'getExperiences'
    ]);

    await TestBed.configureTestingModule({
      imports: [Experience],
      providers: [
        {
          provide: PortfolioData,
          useValue: portfolioDataSpy
        }
      ]
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(Experience);
    component = fixture.componentInstance;
  });

  it('should create', () => {
    portfolioDataSpy.getExperiences.and.returnValue(of(mockExperiences));

    fixture.detectChanges();

    expect(component).toBeTruthy();
  });

  it('should initialize default values', () => {
    expect(component.experiences).toBeNull();
    expect(component.loading).toBeTrue();
  });

  it('should load experiences on init', () => {
    portfolioDataSpy.getExperiences.and.returnValue(of(mockExperiences));

    fixture.detectChanges(); // ngOnInit

    expect(portfolioDataSpy.getExperiences).toHaveBeenCalled();
    expect(component.experiences).toEqual(mockExperiences);
    expect(component.loading).toBeFalse();
  });

  it('should handle null response', () => {
    portfolioDataSpy.getExperiences.and.returnValue(of(null));

    fixture.detectChanges();

    expect(component.experiences).toBeNull();
    expect(component.loading).toBeFalse();
  });
});
