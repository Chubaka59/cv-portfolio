import {Component, inject, OnInit} from '@angular/core';
import {PortfolioData} from '../../core/services/portfolio-data';
import {ProjectModel} from '../../models/project.model';

@Component({
  selector: 'app-projects',
  imports: [],
  templateUrl: './projects.html',
  styleUrl: './projects.scss',
})
export class Projects implements OnInit {
  private dataService = inject(PortfolioData);

  projects: ProjectModel[] | null = null;
  loading = true;

  ngOnInit(): void {
    this.dataService.getProjects().subscribe((data) => {
      this.projects = data;
      this.loading = false;
    })
  }

  protected isValidUrl(value: string): boolean {
    try {
      new URL(value);
      return true;
    } catch {
      return false;
    }
  }
}
