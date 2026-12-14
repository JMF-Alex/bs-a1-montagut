import { Component } from '@angular/core';
import { Navbar } from './components/navbar/navbar';
import { Footer } from './components/footer/footer';

@Component({
  imports: [Navbar, Footer],
  selector: 'app-root',
  templateUrl: './app.html',
})
export class App {}
