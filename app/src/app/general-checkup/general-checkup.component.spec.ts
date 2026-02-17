import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GeneralCheckupComponent } from './general-checkup.component';

describe('GeneralCheckupComponent', () => {
  let component: GeneralCheckupComponent;
  let fixture: ComponentFixture<GeneralCheckupComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ GeneralCheckupComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(GeneralCheckupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
