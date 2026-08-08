import { Component, HostListener, OnInit, PLATFORM_ID, afterNextRender, inject, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { NavigationEnd, Router, RouterLink, RouterLinkActive } from '@angular/router';
import { filter } from 'rxjs';
import { PortfolioData } from '../../services/portfolio-data';
import { ProfileModel } from '../../../models/profile.model';
import { Theme } from '../../services/theme';

const SECTION_IDS = ['hero', 'about', 'skills', 'experience'];

@Component({
  selector: 'app-navbar',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './navbar.html',
  styleUrl: './navbar.scss',
})
export class Navbar implements OnInit {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly isBrowser = isPlatformBrowser(this.platformId);
  private readonly dataService = inject(PortfolioData);
  private readonly router = inject(Router);
  protected readonly theme = inject(Theme);

  private observer?: IntersectionObserver;

  profile: ProfileModel | null = null;
  isScrolled = signal(false);
  isMobileMenuOpen = signal(false);
  activeFragment = signal('hero');
  isHomeRoute = signal(this.router.url.split('#')[0] === '/');

  constructor() {
    afterNextRender(() => this.setupScrollSpy());

    this.router.events
      .pipe(filter((event): event is NavigationEnd => event instanceof NavigationEnd))
      .subscribe((event) => {
        this.isHomeRoute.set(event.urlAfterRedirects.split('#')[0] === '/');
        if (this.isHomeRoute()) {
          this.setupScrollSpy();
        } else {
          this.observer?.disconnect();
        }
      });
  }

  ngOnInit(): void {
    this.dataService.getProfile().subscribe((data) => (this.profile = data));
  }

  @HostListener('window:scroll')
  onScroll() {
    this.isScrolled.set(window.scrollY > 20);
  }

  toggleMobileMenu() {
    this.isMobileMenuOpen.update((value) => !value);
  }

  closeMobileMenu() {
    this.isMobileMenuOpen.set(false);
  }

  private setupScrollSpy(): void {
    if (!this.isBrowser) return;

    this.observer?.disconnect();
    this.observer = new IntersectionObserver(
      (entries) => {
        const topEntry = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (topEntry) this.activeFragment.set(topEntry.target.id);
      },
      { rootMargin: '-40% 0px -50% 0px', threshold: [0, 0.25, 0.5, 0.75, 1] }
    );

    for (const id of SECTION_IDS) {
      const el = document.getElementById(id);
      if (el) this.observer.observe(el);
    }
  }
}
