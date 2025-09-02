import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import {RouterModule, Routes} from "@angular/router";
import {PartnerFormComponent} from "./partner-form/partner-form.component";
import {PartnerListComponent} from "./partner-list/partner-list.component";
import {PointOfSaleListComponent} from "./point-of-sale-list/point-of-sale-list.component";
import {FormsModule, ReactiveFormsModule} from "@angular/forms";
import {ButtonModule} from "primeng/button";
import {TableModule} from "primeng/table";


const routes:Routes=[
  { path: '', redirectTo: 'List', pathMatch: 'full' },
  { path:'New', component:PartnerFormComponent},
  { path:'List', component:PartnerListComponent},
  { path:'PointOfSale', component:PointOfSaleListComponent}
];

@NgModule({
  declarations: [PartnerFormComponent,PartnerListComponent,PointOfSaleListComponent],
    imports: [
        CommonModule, FormsModule, ButtonModule, TableModule, RouterModule.forChild(routes), ReactiveFormsModule
    ],
  exports: [PartnerFormComponent,PartnerListComponent,PointOfSaleListComponent]
})
export class PartnerModule { }
