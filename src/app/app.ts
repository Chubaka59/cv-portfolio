import { Component, OnInit, PLATFORM_ID, inject, signal } from '@angular/core';
import { isPlatformBrowser, ViewportScroller } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import {Navbar} from './core/layout/navbar/navbar';
import {Footer} from './core/layout/footer/footer';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Navbar, Footer],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App implements OnInit {
  protected readonly title = signal('cv-portfolio');

  private readonly platformId = inject(PLATFORM_ID);
  private readonly viewportScroller = inject(ViewportScroller);

  ngOnInit(): void {
    if (isPlatformBrowser(this.platformId)) {
      this.viewportScroller.setOffset(() => [0, window.innerWidth < 1024 ? 72 : 0]);
    }
  }
}
