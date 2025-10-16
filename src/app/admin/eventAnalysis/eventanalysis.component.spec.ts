import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EventanalysisComponent } from './eventanalysis.component';

describe('EventanalysisComponent', () => {
  let component: EventanalysisComponent;
  let fixture: ComponentFixture<EventanalysisComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [EventanalysisComponent]
    });
    fixture = TestBed.createComponent(EventanalysisComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
