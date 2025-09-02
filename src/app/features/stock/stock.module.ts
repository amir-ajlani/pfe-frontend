import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductFormComponent } from './product-form/product-form.component';
import {Routes} from "@angular/router";
import { InventoryReplenishmentComponent } from './inventory-replenishment/inventory-replenishment.component';
import {ProductListComponent} from "./product-list/product-list.component";
import {FixeKitListComponent} from "./fixe-kit-list/fixe-kit-list.component";


const routes: Routes = [

];
@NgModule({
  declarations: [
    ProductFormComponent,
    InventoryReplenishmentComponent,
    ProductListComponent,
    FixeKitListComponent
  ],
  imports: [
    CommonModule
  ]
})
export class StockModule { }
