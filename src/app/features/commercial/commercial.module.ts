import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { OfferListComponent } from './offer-list/offer-list.component';
import { OfferFormComponent } from './offer-form/offer-form.component';
import {FormsModule, ReactiveFormsModule} from "@angular/forms";
import {ButtonModule} from "primeng/button";
import {TableModule} from "primeng/table";
import {RouterModule, Routes} from "@angular/router";


const routes:Routes = [
  { path: '', redirectTo: 'Offer/List', pathMatch: 'full' },
  { path: 'Offer/New', component:OfferFormComponent },
  { path: 'Offer/List', component:OfferListComponent}
];


@NgModule({
  declarations: [
    OfferListComponent,
    OfferFormComponent
  ],
  imports: [
    CommonModule,ReactiveFormsModule,FormsModule,ButtonModule, TableModule ,
    RouterModule.forChild(routes)
  ]
})
export class CommercialModule { }
