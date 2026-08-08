import { ComponentFixture, TestBed } from '@angular/core/testing';
import { of } from 'rxjs';

import { Footer } from './footer';
import { PortfolioData } from '../../services/portfolio-data';
import { ProfileModel } from '../../../models/profile.model';

describe('Footer', () => {
  let component: Footer;
  let fixture: ComponentFixture<Footer>;
  let portfolioDataSpy: jasmine.SpyObj<PortfolioData>;

  const mockProfile: ProfileModel = {
    name: 'John doe',
    title: 'Développeur Java / Angular',
    github: 'https://github.com/test',
    linkedin: 'https://linkedin.com/in/test',
    email: 'test@test.com',
    summary: 'Développeur full stack.',
    about: 'À propos.',
  };

  beforeEach(async () => {
    portfolioDataSpy = jasmine.createSpyObj('PortfolioData', ['getProfile']);
    portfolioDataSpy.getProfile.and.returnValue(of(mockProfile));

    await TestBed.configureTestingModule({
      imports: [Footer],
      providers: [
        { provide: PortfolioData, useValue: portfolioDataSpy },
      ],
    })
    .compileComponents();

    fixture = TestBed.createComponent(Footer);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
