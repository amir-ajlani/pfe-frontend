import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PointOfSaleListComponent } from './point-of-sale-list.component';

describe('PointOfSaleListComponent', () => {
  let component: PointOfSaleListComponent;
  let fixture: ComponentFixture<PointOfSaleListComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [PointOfSaleListComponent]
    });
    fixture = TestBed.createComponent(PointOfSaleListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
