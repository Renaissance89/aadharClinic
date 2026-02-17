import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MatchBookingComponent } from './match-booking.component';

describe('MatchBookingComponent', () => {
  let component: MatchBookingComponent;
  let fixture: ComponentFixture<MatchBookingComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ MatchBookingComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(MatchBookingComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
