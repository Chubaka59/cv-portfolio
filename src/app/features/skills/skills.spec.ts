import { ComponentFixture, TestBed } from '@angular/core/testing';
import { of } from 'rxjs';

import { Skills } from './skills';
import { PortfolioData } from '../../core/services/portfolio-data';
import { SkillModel } from '../../models/skill.model';

describe('Skills', () => {
  let component: Skills;
  let fixture: ComponentFixture<Skills>;
  let portfolioDataSpy: jasmine.SpyObj<PortfolioData>;

  const mockSkills: SkillModel[] = [
    {
      category: 'Langages',
      items: [
        { name: 'Java', level: 90 },
        { name: 'JavaScript', level: 75 },
        { name: 'SQL', level: 80 }
      ]
    },
    {
      category: 'Frameworks',
      items: [
        { name: 'Spring Boot', level: 85 },
        { name: 'Angular', level: 75 }
      ]
    },
    {
      category: 'Outils',
      items: [
        { name: 'Docker', level: 80 },
        { name: 'Git', level: 85 }
      ]
    }
  ];

  beforeEach(async () => {
    portfolioDataSpy = jasmine.createSpyObj('PortfolioData', [
      'getSkill'
    ]);

    await TestBed.configureTestingModule({
      imports: [Skills],
      providers: [
        {
          provide: PortfolioData,
          useValue: portfolioDataSpy
        }
      ]
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(Skills);
    component = fixture.componentInstance;
  });

  it('should create', () => {
    portfolioDataSpy.getSkill.and.returnValue(of(mockSkills));

    fixture.detectChanges();

    expect(component).toBeTruthy();
  });

  it('should initialize default values', () => {
    expect(component.skills).toBeNull();
    expect(component.loading).toBeTrue();
  });

  it('should load skills on init', () => {
    portfolioDataSpy.getSkill.and.returnValue(of(mockSkills));

    fixture.detectChanges(); // ngOnInit

    expect(portfolioDataSpy.getSkill).toHaveBeenCalled();
    expect(component.skills).toEqual(mockSkills);
    expect(component.loading).toBeFalse();
  });

  it('should handle null response', () => {
    portfolioDataSpy.getSkill.and.returnValue(of(null));

    fixture.detectChanges();

    expect(component.skills).toBeNull();
    expect(component.loading).toBeFalse();
  });
});
