import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MonthlyPatientCountComponent } from './monthly-patient-count.component';

describe('MonthlyPatientCountComponent', () => {
  let component: MonthlyPatientCountComponent;
  let fixture: ComponentFixture<MonthlyPatientCountComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ MonthlyPatientCountComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(MonthlyPatientCountComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
