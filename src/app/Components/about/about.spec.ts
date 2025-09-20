import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ABout } from './about';

describe('ABout', () => {
  let component: ABout;
  let fixture: ComponentFixture<ABout>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ABout]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ABout);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
