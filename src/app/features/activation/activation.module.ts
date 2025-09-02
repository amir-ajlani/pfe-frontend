import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivationFormComponent } from './activation-form/activation-form.component';
import { ActivationListComponent } from './activation-list/activation-list.component';
import { CustomerFormComponent } from '../customer/customer-form/customer-form.component';
import {RouterModule, Routes} from "@angular/router";
import {FormsModule, ReactiveFormsModule} from "@angular/forms";
import {CustomerModule} from "../customer/customer.module";


const routes: Routes = [
  { path: '', redirectTo: 'List', pathMatch: 'full' },
  { path: 'List', component: ActivationListComponent },
  { path: 'New', component: ActivationFormComponent },

];
@NgModule({
  declarations: [
    ActivationFormComponent,
    ActivationListComponent
  ],
  imports: [
    CommonModule,RouterModule.forChild(routes),
    ReactiveFormsModule,
    FormsModule,
    CustomerModule
  ]
})
export class ActivationModule { }
