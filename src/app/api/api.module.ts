import { NgModule, ModuleWithProviders, SkipSelf, Optional } from '@angular/core';
import { Configuration } from './configuration';
import { HttpClient } from '@angular/common/http';

import {AuthControllerService} from "./service/authController.service";
import {BoxActivationControllerService} from "./service/boxActivationController.service";
import {BusinessCustomerControllerService} from "./service/businessCustomerController.service";
import {ContractService} from "./service/contract.service";
import {FiberActivationControllerService} from "./service/fiberActivationController.service";
import {FixeActivationControllerService} from "./service/fixeActivationController.service";
import {FixeKitsService} from "./service/fixeKits.service";
import {IndividualCustomerControllerService} from "./service/individualCustomerController.service";
import {PartnerControllerService} from "./service/partnerController.service";
import {PointOfSaleControllerService} from "./service/pointOfSaleController.service";
import {ProductControllerService} from "./service/productController.service";
import {TicketControllerService} from "./service/ticketController.service";
import {UserAccountControllerService} from "./service/userAccountController.service";



@NgModule({
  imports:      [],
  declarations: [],
  exports:      [],
  providers: [
    AuthControllerService,
    BoxActivationControllerService,
    BusinessCustomerControllerService,
    ContractService,
    FiberActivationControllerService,
    FixeActivationControllerService,
    FixeKitsService,
    IndividualCustomerControllerService,
    PartnerControllerService,
    PointOfSaleControllerService,
    ProductControllerService,
    TicketControllerService,
    UserAccountControllerService ]
})
export class ApiModule {
  public static forRoot(configurationFactory: () => Configuration): ModuleWithProviders<ApiModule> {
    return {
      ngModule: ApiModule,
      providers: [ { provide: Configuration, useFactory: configurationFactory } ]
    };
  }

  constructor( @Optional() @SkipSelf() parentModule: ApiModule,
               @Optional() http: HttpClient) {
    if (parentModule) {
      throw new Error('ApiModule is already loaded. Import in your base AppModule only.');
    }
    if (!http) {
      throw new Error('You need to import the HttpClientModule in your AppModule! \n' +
        'See also https://github.com/angular/angular/issues/20575');
    }
  }
}

