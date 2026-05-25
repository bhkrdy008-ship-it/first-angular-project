import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SalesProject } from './sales-project';

describe('SalesProject', () => {
  let component: SalesProject;
  let fixture: ComponentFixture<SalesProject>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [SalesProject],
    }).compileComponents();

    fixture = TestBed.createComponent(SalesProject);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
