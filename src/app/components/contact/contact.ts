import { Component, signal } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { ACTIVITIES } from '../../data/activities';

@Component({
  selector: 'app-contact',
  imports: [FormsModule],
  templateUrl: './contact.html',
})
export class Contact {
  protected readonly activities = ACTIVITIES;
  protected readonly sent = signal(false);
  protected readonly info = [
    { label: 'Address', value: '24 Riverside Avenue, Northside' },
    { label: 'Phone', value: '+1 555 013 2200' },
    { label: 'Email', value: 'info@northsideclub.example' },
    { label: 'Opening hours', value: 'Mon-Fri 07:00-22:00 · Sat 08:00-15:00' },
  ];

  protected submit(form: NgForm): void {
    if (form.invalid) {
      return;
    }
    this.sent.set(true);
    form.resetForm();
  }
}
