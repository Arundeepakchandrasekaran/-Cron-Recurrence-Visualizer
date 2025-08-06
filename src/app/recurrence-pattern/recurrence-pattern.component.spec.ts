import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RecurrencePatternComponent } from './recurrence-pattern.component';

describe('RecurrencePatternComponent', () => {
  let component: RecurrencePatternComponent;
  let fixture: ComponentFixture<RecurrencePatternComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ RecurrencePatternComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RecurrencePatternComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
