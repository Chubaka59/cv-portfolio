import { TestBed } from '@angular/core/testing';
import { Home } from './home';
import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { By } from '@angular/platform-browser';

describe('Home Component', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Home],
      providers: [
        provideRouter([]),
        provideHttpClient() // ✅ FIX CRUCIAL
      ]
    }).compileComponents();
  });

  function createFixture() {
    const fixture = TestBed.createComponent(Home);
    fixture.detectChanges();
    return fixture;
  }

  it('should create the Home component', () => {
    const fixture = createFixture();
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should render Hero component', () => {
    const fixture = createFixture();

    expect(fixture.debugElement.query(By.css('app-hero'))).toBeTruthy();
  });

  it('should render About component', () => {
    const fixture = createFixture();

    expect(fixture.debugElement.query(By.css('app-about'))).toBeTruthy();
  });

  it('should render Skills component', () => {
    const fixture = createFixture();

    expect(fixture.debugElement.query(By.css('app-skills'))).toBeTruthy();
  });

  it('should render Experience component', () => {
    const fixture = createFixture();

    expect(fixture.debugElement.query(By.css('app-experience'))).toBeTruthy();
  });
});
