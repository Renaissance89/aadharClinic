import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PatientCountComponent } from './patient-count.component';

describe('PatientCountComponent', () => {
  let component: PatientCountComponent;
  let fixture: ComponentFixture<PatientCountComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PatientCountComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PatientCountComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
