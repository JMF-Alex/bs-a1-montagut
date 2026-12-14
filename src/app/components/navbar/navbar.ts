import { Component } from '@angular/core';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.html',
})
export class Navbar {
  protected readonly links = [
    { label: 'Activities', href: '#activities' },
    { label: 'Schedule', href: '#schedule' },
    { label: 'Coaches', href: '#coaches' },
    { label: 'Contact', href: '#contact' },
  ];
}
