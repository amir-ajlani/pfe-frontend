import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InventoryReplenishmentComponent } from './inventory-replenishment.component';

describe('InventoryReplenishmentComponent', () => {
  let component: InventoryReplenishmentComponent;
  let fixture: ComponentFixture<InventoryReplenishmentComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [InventoryReplenishmentComponent]
    });
    fixture = TestBed.createComponent(InventoryReplenishmentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
