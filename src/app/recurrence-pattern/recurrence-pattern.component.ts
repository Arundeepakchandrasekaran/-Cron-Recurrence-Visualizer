import { Component } from '@angular/core';

@Component({
  selector: 'app-recurrence-pattern',
  templateUrl: './recurrence-pattern.component.html',
  styleUrls: ['./recurrence-pattern.component.scss']
})
export class RecurrencePatternComponent {

    pattern = 'daily';
  time = '13:00';
  description = '';

  selectedDays: string[] = [];
  dayOfMonth = 1;

  daysOfWeek = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

  toggleDay(day: string, event: Event) {
    const checked = (event.target as HTMLInputElement).checked;
    if (checked) this.selectedDays.push(day);
    else this.selectedDays = this.selectedDays.filter(d => d !== day);
    this.updateDescription();
  }

  updateDescription() {
    const formattedTime = this.formatTime(this.time);

    if (this.pattern === 'daily') {
      this.description = `Runs every day at ${formattedTime}.`;
    } else if (this.pattern === 'weekly') {
      const days = this.selectedDays.join(', ');
      this.description = `Runs every week on ${days} at ${formattedTime}.`;
    } else if (this.pattern === 'monthly') {
      this.description = `Runs every month on the ${this.dayOfMonth}th day at ${formattedTime}.`;
    }
  }

  formatTime(time: string): string {
    const [h, m] = time.split(':').map(Number);
    const suffix = h >= 12 ? 'PM' : 'AM';
    const hour = h % 12 || 12;
    return `${hour}:${m.toString().padStart(2, '0')} ${suffix}`;
  }
}
