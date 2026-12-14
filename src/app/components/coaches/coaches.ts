import { Component } from '@angular/core';
import { COACHES } from '../../data/coaches';

@Component({
  selector: 'app-coaches',
  templateUrl: './coaches.html',
})
export class Coaches {
  protected readonly coaches = COACHES;

  protected initials(name: string): string {
    return name
      .split(' ')
      .map((part) => part[0])
      .join('');
  }
}
