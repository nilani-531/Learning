import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DemoQNComponent } from './demo-qn.component';

describe('DemoQNComponent', () => {
  let component: DemoQNComponent;
  let fixture: ComponentFixture<DemoQNComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ DemoQNComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DemoQNComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
