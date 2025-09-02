import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FixeKitListComponent } from './fixe-kit-list.component';

describe('FixeKitListComponent', () => {
  let component: FixeKitListComponent;
  let fixture: ComponentFixture<FixeKitListComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [FixeKitListComponent]
    });
    fixture = TestBed.createComponent(FixeKitListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
