import { ComponentFixture, TestBed } from '@angular/core/testing';
import { of } from 'rxjs';

import { Projects } from './projects';
import { PortfolioData } from '../../core/services/portfolio-data';
import { ProjectModel } from '../../models/project.model';

describe('Projects', () => {
  let component: Projects;
  let fixture: ComponentFixture<Projects>;
  let portfolioDataSpy: jasmine.SpyObj<PortfolioData>;

  const mockProjects: ProjectModel[] = [
    {
      title: 'Application de Comptabilité',
      description: 'Gestion ventes, stocks, utilisateurs et reporting.',
      date: '2024',
      techs: ['Angular', 'Java', 'Spring Boot'],
      features: ['Gestion des ventes'],
      learnings: ["Approfondissement de l'architecture Spring Boot / Angular"],
      challenges: ['Gestion de la cohérence des stocks'],
      github: 'https://github.com/example/comptabilite',
      siteUrl: 'https://comptabilite.example.com'
    },
    {
      title: 'Ancien projet',
      description: 'Un projet qui n\'est plus hébergé.',
      date: '2022',
      techs: ['Angular'],
      features: [],
      learnings: [],
      challenges: [],
      github: 'https://github.com/example/ancien-projet',
      siteUrl: 'Plus en ligne car plus utilisé'
    }
  ];

  beforeEach(async () => {
    portfolioDataSpy = jasmine.createSpyObj('PortfolioData', [
      'getProjects'
    ]);

    await TestBed.configureTestingModule({
      imports: [Projects],
      providers: [
        {
          provide: PortfolioData,
          useValue: portfolioDataSpy
        }
      ]
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(Projects);
    component = fixture.componentInstance;
  });

  it('should create', () => {
    portfolioDataSpy.getProjects.and.returnValue(of(mockProjects));

    fixture.detectChanges();

    expect(component).toBeTruthy();
  });

  it('should initialize default values', () => {
    expect(component.projects).toBeNull();
    expect(component.loading).toBeTrue();
  });

  it('should load projects on init', () => {
    portfolioDataSpy.getProjects.and.returnValue(of(mockProjects));

    fixture.detectChanges(); // ngOnInit

    expect(portfolioDataSpy.getProjects).toHaveBeenCalled();
    expect(component.projects).toEqual(mockProjects);
    expect(component.loading).toBeFalse();
  });

  it('should handle null response', () => {
    portfolioDataSpy.getProjects.and.returnValue(of(null));

    fixture.detectChanges();

    expect(component.projects).toBeNull();
    expect(component.loading).toBeFalse();
  });

  it('should treat a real URL as valid for the site button', () => {
    portfolioDataSpy.getProjects.and.returnValue(of(mockProjects));

    fixture.detectChanges();

    expect(component['isValidUrl'](mockProjects[0].siteUrl)).toBeTrue();
  });

  it('should treat free text as invalid for the site button', () => {
    portfolioDataSpy.getProjects.and.returnValue(of(mockProjects));

    fixture.detectChanges();

    expect(component['isValidUrl'](mockProjects[1].siteUrl)).toBeFalse();
  });
});
