import { Component } from '@angular/core';
import { ACTIVITIES } from '../../data/activities';

@Component({
  selector: 'app-activities',
  templateUrl: './activities.html',
})
export class Activities {
  protected readonly activities = ACTIVITIES;
}
