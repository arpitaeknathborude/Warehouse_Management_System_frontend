import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Binlocation } from './binlocation';

describe('Binlocation', () => {
  let component: Binlocation;
  let fixture: ComponentFixture<Binlocation>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Binlocation],
    }).compileComponents();

    fixture = TestBed.createComponent(Binlocation);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
