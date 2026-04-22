import {Component, inject, OnInit} from '@angular/core';
import {PortfolioData} from '../../core/services/portfolio-data';
import {SkillModel} from '../../models/skill.model';

@Component({
  selector: 'app-skills',
  imports: [],
  templateUrl: './skills.html',
  styleUrl: './skills.scss',
})
export class Skills implements OnInit {
  private dataService = inject(PortfolioData);

  skills: SkillModel[] | null = null;
  loading = true;

  ngOnInit(): void {
    this.dataService.getSkill().subscribe((data) => {
      this.skills = data;
      this.loading = false;
    })
  }
}
