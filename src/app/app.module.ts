import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { RecurrencePatternComponent } from './recurrence-pattern/recurrence-pattern.component';
import { CronVisualizerComponent } from './cron-visualizer/cron-visualizer.component';
import { FormsModule } from '@angular/forms';

@NgModule({
  declarations: [
    AppComponent,
    RecurrencePatternComponent,
    CronVisualizerComponent
  ],
  imports: [
    BrowserModule,
    FormsModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
