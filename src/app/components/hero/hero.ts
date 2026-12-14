import { Component } from '@angular/core';

@Component({
  selector: 'app-hero',
  templateUrl: './hero.html',
  styleUrl: './hero.scss',
})
export class Hero {
  protected readonly stats = [
    { value: '1,200+', label: 'Members' },
    { value: '20+', label: 'Weekly classes' },
    { value: '15', label: 'Coaches' },
    { value: '25', label: 'Years of history' },
  ];
}
