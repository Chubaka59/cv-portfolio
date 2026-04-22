import {Component, inject, OnInit} from '@angular/core';
import {PortfolioData} from '../../core/services/portfolio-data';
import {ProfileModel} from '../../models/profile.model';

@Component({
  selector: 'app-hero',
  imports: [],
  templateUrl: './hero.html',
  styleUrl: './hero.scss',
})
export class Hero implements OnInit {
  private dataService = inject(PortfolioData);

  profile: ProfileModel | null = null;
  loading = true;

  ngOnInit(): void {
    this.dataService.getProfile().subscribe((data) => {
      this.profile = data;
      this.loading = false;
    });
  }
}
