import { Component } from '@angular/core';
import { Navbar } from './components/navbar/navbar';
import { Hero } from './components/hero/hero';
import { Activities } from './components/activities/activities';
import { Schedule } from './components/schedule/schedule';
import { Coaches } from './components/coaches/coaches';
import { Footer } from './components/footer/footer';

@Component({
  imports: [Navbar, Hero, Activities, Schedule, Coaches, Footer],
  selector: 'app-root',
  templateUrl: './app.html',
})
export class App {}
