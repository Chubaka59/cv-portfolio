import { Component, OnInit, inject } from '@angular/core';
import { PortfolioData } from '../../services/portfolio-data';
import { ProfileModel } from '../../../models/profile.model';

@Component({
  selector: 'app-footer',
  imports: [],
  templateUrl: './footer.html',
  styleUrl: './footer.scss',
})
export class Footer implements OnInit {
  private dataService = inject(PortfolioData);

  profile: ProfileModel | null = null;
  readonly currentYear = new Date().getFullYear();

  ngOnInit(): void {
    this.dataService.getProfile().subscribe((data) => (this.profile = data));
  }
}
