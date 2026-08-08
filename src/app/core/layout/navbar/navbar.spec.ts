import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { of } from 'rxjs';
import { Navbar } from './navbar';
import { PortfolioData } from '../../services/portfolio-data';
import { ProfileModel } from '../../../models/profile.model';

describe('Navbar', () => {
  let component: Navbar;
  let fixture: ComponentFixture<Navbar>;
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
      imports: [Navbar],
      providers: [
        provideRouter([]),
        { provide: PortfolioData, useValue: portfolioDataSpy },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(Navbar);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create the navbar component', () => {
    expect(component).toBeTruthy();
  });

  it('should initialize signals with default values', () => {
    expect(component.isScrolled()).toBeFalse();
    expect(component.isMobileMenuOpen()).toBeFalse();
  });

  describe('onScroll', () => {

    it('should set isScrolled to true when scrollY > 20', () => {
      spyOnProperty(window, 'scrollY', 'get').and.returnValue(50);

      component.onScroll();

      expect(component.isScrolled()).toBeTrue();
    });

    it('should set isScrolled to false when scrollY <= 20', () => {
      spyOnProperty(window, 'scrollY', 'get').and.returnValue(10);

      component.onScroll();

      expect(component.isScrolled()).toBeFalse();
    });

  });

  describe('toggleMobileMenu', () => {

    it('should open mobile menu when closed', () => {
      component.toggleMobileMenu();

      expect(component.isMobileMenuOpen()).toBeTrue();
    });

    it('should close mobile menu when opened', () => {
      component.isMobileMenuOpen.set(true);

      component.toggleMobileMenu();

      expect(component.isMobileMenuOpen()).toBeFalse();
    });

  });

  describe('closeMobileMenu', () => {

    it('should set mobile menu to false', () => {
      component.isMobileMenuOpen.set(true);

      component.closeMobileMenu();

      expect(component.isMobileMenuOpen()).toBeFalse();
    });

  });

});
