import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CalendarViewComponent } from './calender-view.component';

describe('CalenderViewComponent', () => {
  let component: CalendarViewComponent;
  let fixture: ComponentFixture<CalendarViewComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [CalendarViewComponent]
    });
    fixture = TestBed.createComponent(CalendarViewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
