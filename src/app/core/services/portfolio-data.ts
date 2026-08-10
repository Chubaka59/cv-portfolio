import {inject, Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {catchError, Observable, of} from 'rxjs';
import {ProfileModel} from '../../models/profile.model';
import {SkillModel} from '../../models/skill.model';
import {ExperienceModel} from '../../models/experience.model';
import {ProjectModel} from '../../models/project.model';

@Injectable({
  providedIn: 'root',
})
export class PortfolioData {
  private http = inject(HttpClient);

  getProfile(): Observable<ProfileModel | null> {
    return this.http.get<ProfileModel>('/data/profile.json').pipe(
      catchError((err) => {
        console.error('Erreur chargement profile:', err);
        return of(null);
      })
    );
  }

  getSkill(): Observable<SkillModel[] | null> {
    return this.http.get<SkillModel[]>('/data/skills.json').pipe(
      catchError((err) => {
        console.error('Erreur chargement skills:', err);
        return of(null);
      })
    )
  }

  getExperiences(): Observable<ExperienceModel[] | null> {
    return this.http.get<ExperienceModel[]>('/data/experiences.json').pipe(
      catchError((err) => {
        console.error('Erreur chargement experiences:', err);
        return of(null);
      })
    )
  }

  getProjects(): Observable<ProjectModel[] | null> {
    return this.http.get<ProjectModel[]>('/data/projects.json').pipe(
      catchError((err) => {
        console.error('Erreur chargement projects:', err);
        return of(null);
      })
    )
  }
}
