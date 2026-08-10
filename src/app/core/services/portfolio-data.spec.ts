import { TestBed } from '@angular/core/testing';
import {
  HttpClientTestingModule,
  HttpTestingController
} from '@angular/common/http/testing';

import { PortfolioData } from './portfolio-data';
import { ProfileModel } from '../../models/profile.model';
import { SkillModel } from '../../models/skill.model';
import { ExperienceModel } from '../../models/experience.model';
import { ProjectModel } from '../../models/project.model';

describe('PortfolioData', () => {
  let service: PortfolioData;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [PortfolioData]
    });

    service = TestBed.inject(PortfolioData);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should create service', () => {
    expect(service).toBeTruthy();
  });

  describe('getProfile', () => {
    it('should return profile data', () => {
      const mockProfile: ProfileModel = {
        name: 'John doe',
        title: 'Développeur Java / Angular',
        github: 'https://github.com/test',
        linkedin: 'https://linkedin.com/in/test',
        email: 'test@test.com',
        summary: 'Résumé',
        about: 'À propos'
      };

      service.getProfile().subscribe(result => {
        expect(result).toEqual(mockProfile);
      });

      const req = httpMock.expectOne('/data/profile.json');
      expect(req.request.method).toBe('GET');

      req.flush(mockProfile);
    });

    it('should return null on profile error', () => {
      service.getProfile().subscribe(result => {
        expect(result).toBeNull();
      });

      const req = httpMock.expectOne('/data/profile.json');

      req.flush('error', {
        status: 404,
        statusText: 'Not Found'
      });
    });
  });

  describe('getSkill', () => {
    it('should return skills data', () => {
      const mockSkills: SkillModel[] = [
        {
          category: 'Langages',
          items: [
            { name: 'Java', level: 90 }
          ]
        }
      ];

      service.getSkill().subscribe(result => {
        expect(result).toEqual(mockSkills);
      });

      const req = httpMock.expectOne('/data/skills.json');
      expect(req.request.method).toBe('GET');

      req.flush(mockSkills);
    });

    it('should return null on skills error', () => {
      service.getSkill().subscribe(result => {
        expect(result).toBeNull();
      });

      const req = httpMock.expectOne('/data/skills.json');

      req.flush('error', {
        status: 500,
        statusText: 'Server Error'
      });
    });
  });

  describe('getExperiences', () => {
    it('should return experiences data', () => {
      const mockExperiences: ExperienceModel[] = [
        {
          company: 'Microsoft',
          role: 'Développeur',
          location: 'San Francisco',
          start: '07/2023',
          end: null,
          description: ['Développement'],
          techs: ['Angular', 'Java']
        }
      ];

      service.getExperiences().subscribe(result => {
        expect(result).toEqual(mockExperiences);
      });

      const req = httpMock.expectOne('/data/experiences.json');
      expect(req.request.method).toBe('GET');

      req.flush(mockExperiences);
    });

    it('should return null on experiences error', () => {
      service.getExperiences().subscribe(result => {
        expect(result).toBeNull();
      });

      const req = httpMock.expectOne('/data/experiences.json');

      req.flush('error', {
        status: 500,
        statusText: 'Server Error'
      });
    });
  });

  describe('getProjects', () => {
    it('should return projects data', () => {
      const mockProjects: ProjectModel[] = [
        {
          title: 'Application de Comptabilité',
          description: 'Gestion ventes, stocks, utilisateurs et reporting.',
          date: '2024',
          techs: ['Angular', 'Java'],
          features: ['Gestion des ventes'],
          learnings: ["Approfondissement de l'architecture Spring Boot"],
          challenges: ['Gestion de la cohérence des stocks'],
          github: 'https://github.com/test/comptabilite',
          siteUrl: 'Plus en ligne car plus utilisé'
        }
      ];

      service.getProjects().subscribe(result => {
        expect(result).toEqual(mockProjects);
      });

      const req = httpMock.expectOne('/data/projects.json');
      expect(req.request.method).toBe('GET');

      req.flush(mockProjects);
    });

    it('should return null on projects error', () => {
      service.getProjects().subscribe(result => {
        expect(result).toBeNull();
      });

      const req = httpMock.expectOne('/data/projects.json');

      req.flush('error', {
        status: 500,
        statusText: 'Server Error'
      });
    });
  });
});
