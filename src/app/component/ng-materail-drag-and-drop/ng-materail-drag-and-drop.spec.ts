import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NgMaterailDragAndDrop } from './ng-materail-drag-and-drop';

describe('NgMaterailDragAndDrop', () => {
  let component: NgMaterailDragAndDrop;
  let fixture: ComponentFixture<NgMaterailDragAndDrop>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NgMaterailDragAndDrop]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NgMaterailDragAndDrop);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
