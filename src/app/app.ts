import { Component } from '@angular/core';
import { Navbar } from './components/navbar/navbar';
import { Hero } from './components/hero/hero';
import { Activities } from './components/activities/activities';
import { Schedule } from './components/schedule/schedule';
import { Coaches } from './components/coaches/coaches';
import { Contact } from './components/contact/contact';
import { Footer } from './components/footer/footer';

@Component({
  imports: [Navbar, Hero, Activities, Schedule, Coaches, Contact, Footer],
  selector: 'app-root',
  templateUrl: './app.html',
})
export class App {}
