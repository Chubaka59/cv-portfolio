import { Component } from '@angular/core';
import {Hero} from '../../features/hero/hero';
import {About} from '../../features/about/about';
import {Skills} from '../../features/skills/skills';
import {Experience} from '../../features/experience/experience';

@Component({
  selector: 'app-home',
  imports: [
    Hero,
    About,
    Skills,
    Experience
  ],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {

}
