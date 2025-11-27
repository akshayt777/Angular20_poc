import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NgMaterailAccordian } from './ng-materail-accordian';

describe('NgMaterailAccordian', () => {
  let component: NgMaterailAccordian;
  let fixture: ComponentFixture<NgMaterailAccordian>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NgMaterailAccordian]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NgMaterailAccordian);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
