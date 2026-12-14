import { Component } from '@angular/core';
import { Navbar } from './components/navbar/navbar';
import { Hero } from './components/hero/hero';
import { Footer } from './components/footer/footer';

@Component({
  imports: [Navbar, Hero, Footer],
  selector: 'app-root',
  templateUrl: './app.html',
})
export class App {}
