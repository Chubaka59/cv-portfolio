import {Component, inject, OnInit} from '@angular/core';
import {PortfolioData} from '../../core/services/portfolio-data';
import {ExperienceModel} from '../../models/experience.model';
import {ExperienceDatePipe} from '../../shared/pipes/experience-date-pipe';
import {ExperienceDurationPipe} from '../../shared/pipes/experience-duration-pipe';

@Component({
  selector: 'app-experience',
  imports: [
    ExperienceDatePipe,
    ExperienceDurationPipe
  ],
  templateUrl: './experience.html',
  styleUrl: './experience.scss',
})
export class Experience implements OnInit {
  private dataService = inject(PortfolioData);

  experiences: ExperienceModel[] | null = null;
  loading = true;

  ngOnInit(): void {
    this.dataService.getExperiences().subscribe((data) => {
      this.experiences = data;
      this.loading = false;
    })
  }
}
