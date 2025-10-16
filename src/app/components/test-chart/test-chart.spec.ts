import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TestChart } from './test-chart';

describe('TestChart', () => {
  let component: TestChart;
  let fixture: ComponentFixture<TestChart>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TestChart]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TestChart);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
