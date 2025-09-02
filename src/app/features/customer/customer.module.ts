import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import {CustomerFormComponent} from "./customer-form/customer-form.component";
import {RouterModule, Routes} from "@angular/router";
import { CustomerListComponent } from './customer-list/customer-list.component';
import {FormsModule, ReactiveFormsModule} from "@angular/forms";

const routes: Routes = [
  { path: '', redirectTo: 'list', pathMatch: 'full' },
  { path: 'form',component:CustomerFormComponent },
  { path: 'list',component:CustomerListComponent}
  ]

@NgModule({
  declarations: [CustomerFormComponent, CustomerListComponent],
  imports: [
    CommonModule,RouterModule.forChild(routes),
    ReactiveFormsModule,
    FormsModule,
  ],
  exports:[CustomerFormComponent]
})
export class CustomerModule { }
