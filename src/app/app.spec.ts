import { TestBed } from '@angular/core/testing';
import { App } from './app';
import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { By } from '@angular/platform-browser';

describe('App (Angular 20 best practice)', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [
        provideRouter([]), // remplace RouterTestingModule (deprecated)
        provideHttpClient(),
        provideHttpClientTesting()
      ]
    }).compileComponents();
  });

  function createFixture() {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    return fixture;
  }

  it('should create the app', () => {
    const fixture = createFixture();
    const app = fixture.componentInstance;

    expect(app).toBeTruthy();
  });

  it('should have correct title signal value', () => {
    const fixture = createFixture();
    const app = fixture.componentInstance;

    // accès propre même si signal est protected
    const title = (app as any).title();

    expect(title).toBe('cv-portfolio');
  });

  it('should render router outlet', () => {
    const fixture = createFixture();

    const routerOutlet = fixture.debugElement.query(
      By.css('router-outlet')
    );

    expect(routerOutlet).toBeTruthy();
  });

  it('should render navbar component', () => {
    const fixture = createFixture();

    const navbar = fixture.debugElement.query(
      By.css('app-navbar')
    );

    expect(navbar).toBeTruthy();
  });

  it('should render footer component', () => {
    const fixture = createFixture();

    const footer = fixture.debugElement.query(
      By.css('app-footer')
    );

    expect(footer).toBeTruthy();
  });
});
