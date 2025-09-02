import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ContentWrapperComponent } from './content-wrapper/content-wrapper.component';
import { HomeComponent } from './home/home.component';
import { MainFooterComponent } from './main-footer/main-footer.component';
import { MainNavbarComponent } from './main-navbar/main-navbar.component';
import { MainSidebarComponent } from './main-sidebar/main-sidebar.component';
import {RouterModule, Routes} from "@angular/router";
import {TranslateModule} from "@ngx-translate/core";
import {authGuard} from "../common/auth.guard";

const routes: Routes = [
  {
    path: '',
    component: HomeComponent,
    children: [
      { path: '', redirectTo: 'Activations', pathMatch: 'full' },
      {
        path: 'Partners',
        loadChildren: () => import('../features/partner/partner.module').then(m => m.PartnerModule)  ,
        canActivate: [authGuard],
        data: { roles: ['BO'] }
      },
      { path: 'Stock', loadChildren: () => import('../features/stock/stock.module').then(m => m.StockModule) },
      {
        path: 'Activations',
        loadChildren: () => import('../features/activation/activation.module').then(m => m.ActivationModule),
        canActivate: [authGuard],
        data: { roles: ['PARTNER', 'BO'] }
      },
      { path: 'Commercial',
        loadChildren: () => import('../features/commercial/commercial.module').then(m => m.CommercialModule),
        canActivate: [authGuard],
        data: { roles: ['BO'] }
      },
      { path: 'Customer',
        loadChildren: () => import('../features/customer/customer.module').then(m => m.CustomerModule),
        canActivate: [authGuard],
        data: { roles: ['PARTNER', 'BO'] }
      }

    ]
  }
];

@NgModule({
  declarations: [
    ContentWrapperComponent,
    HomeComponent,
    MainFooterComponent,
    MainNavbarComponent,
    MainSidebarComponent
  ],
  imports: [
    CommonModule,TranslateModule ,RouterModule.forChild(routes)
  ]
})
export class LayoutModule { }
