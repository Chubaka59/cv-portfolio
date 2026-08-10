import { Component } from '@angular/core';
import {Hero} from '../../features/hero/hero';
import {About} from '../../features/about/about';
import {Skills} from '../../features/skills/skills';
import {Experience} from '../../features/experience/experience';
import {Projects} from '../../features/projects/projects';

@Component({
  selector: 'app-home',
  imports: [
    Hero,
    About,
    Skills,
    Experience,
    Projects
  ],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {

}
