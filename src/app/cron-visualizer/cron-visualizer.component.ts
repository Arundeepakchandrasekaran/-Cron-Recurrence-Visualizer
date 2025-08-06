import { Component } from '@angular/core';

@Component({
  selector: 'app-cron-visualizer',
  templateUrl: './cron-visualizer.component.html',
  styleUrls: ['./cron-visualizer.component.scss']
})
export class CronVisualizerComponent {

  cronExpression = '';
  parsedFields: { label: string; value: string; active: boolean }[] = [];

  onCronChange() {
    const cleaned = this.cronExpression.trim().replace(/\s+/g, ' ');
    const parts = cleaned.split(' ');

    if (parts.length !== 6) {
      this.resetFields();
      return;
    }

    const labels = ['Seconds', 'Minutes', 'Hours', 'Days', 'Month', 'Day of Week'];
    this.parsedFields = parts.map((value, i) => ({
      label: labels[i],
      value,
      active: value !== '*'
    }));
  }

  resetFields() {
    const labels = ['Seconds', 'Minutes', 'Hours', 'Days', 'Month', 'Day of Week'];
    this.parsedFields = labels.map(label => ({
      label,
      value: '*',
      active: false
    }));
  }
}
