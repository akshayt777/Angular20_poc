import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Singal } from './singal';

describe('Singal', () => {
  let component: Singal;
  let fixture: ComponentFixture<Singal>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Singal]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Singal);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
