import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Picktask } from './picktask';

describe('Picktask', () => {
  let component: Picktask;
  let fixture: ComponentFixture<Picktask>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Picktask],
    }).compileComponents();

    fixture = TestBed.createComponent(Picktask);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
