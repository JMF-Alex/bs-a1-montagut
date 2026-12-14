import { Component } from '@angular/core';
import { DAYS, SCHEDULE } from '../../data/schedule';

@Component({
  selector: 'app-schedule',
  templateUrl: './schedule.html',
})
export class Schedule {
  protected readonly days = DAYS;
  protected readonly slots = SCHEDULE;
}
