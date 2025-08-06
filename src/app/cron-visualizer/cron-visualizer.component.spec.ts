import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CronVisualizerComponent } from './cron-visualizer.component';

describe('CronVisualizerComponent', () => {
  let component: CronVisualizerComponent;
  let fixture: ComponentFixture<CronVisualizerComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CronVisualizerComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CronVisualizerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
