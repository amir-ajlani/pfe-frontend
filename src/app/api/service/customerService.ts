import { Inject, Injectable, Optional } from '@angular/core';
import { HttpClient, HttpHeaders, HttpParams, HttpResponse, HttpEvent } from '@angular/common/http';
import { CustomHttpUrlEncodingCodec } from '../encoder';
import { Observable } from 'rxjs';
import { IndividualCustomerRequestDTO } from '../model/individualCustomerRequestDTO';
import { IndividualCustomerResponseDTO } from '../model/individualCustomerResponseDTO';
import { BusinessCustomerRequestDTO } from '../model/businessCustomerRequestDTO';
import { BusinessCustomerResponseDTO } from '../model/businessCustomerResponseDTO';
import { BASE_PATH, COLLECTION_FORMATS } from '../variables';
import { Configuration } from '../configuration';
import {Customer} from "./api";
import {environment} from "../../../environment/environment";

@Injectable({
  providedIn: 'root'
})
export class CustomerService {
  protected basePath = 'http://localhost:9002/api';
  public defaultHeaders = new HttpHeaders();
  public configuration = new Configuration();

  constructor(
    protected httpClient: HttpClient,
    @Optional() @Inject(BASE_PATH) basePath: string,
    @Optional() configuration: Configuration
  ) {
    if (basePath) {
      this.basePath = basePath;
    }
    if (configuration) {
      this.configuration = configuration;
      this.basePath = basePath || configuration.basePath || this.basePath;
    }
  }

  private canConsumeForm(consumes: string[]): boolean {
    const form = 'multipart/form-data';
    for (const consume of consumes) {
      if (form === consume) {
        return true;
      }
    }
    return false;
  }

  // Individual Customer Methods
  public createIndividualCustomer(
    body: IndividualCustomerRequestDTO,
    observe?: 'body',
    reportProgress?: boolean
  ): Observable<IndividualCustomerResponseDTO>;
  public createIndividualCustomer(
    body: IndividualCustomerRequestDTO,
    observe?: 'response',
    reportProgress?: boolean
  ): Observable<HttpResponse<IndividualCustomerResponseDTO>>;
  public createIndividualCustomer(
    body: IndividualCustomerRequestDTO,
    observe?: 'events',
    reportProgress?: boolean
  ): Observable<HttpEvent<IndividualCustomerResponseDTO>>;
  public createIndividualCustomer(
    body: IndividualCustomerRequestDTO,
    observe: any = 'body',
    reportProgress: boolean = false
  ): Observable<any> {
    if (body === null || body === undefined) {
      throw new Error('Required parameter body was null or undefined when calling createIndividualCustomer.');
    }

    let headers = this.defaultHeaders;
    let httpHeaderAccepts: string[] = ['*/*'];
    const httpHeaderAcceptSelected: string | undefined = this.configuration.selectHeaderAccept(httpHeaderAccepts);
    if (httpHeaderAcceptSelected != undefined) {
      headers = headers.set('Accept', httpHeaderAcceptSelected);
    }

    const consumes: string[] = ['application/json'];
    const httpContentTypeSelected: string | undefined = this.configuration.selectHeaderContentType(consumes);
    if (httpContentTypeSelected != undefined) {
      headers = headers.set('Content-Type', httpContentTypeSelected);
    }

    return this.httpClient.request<IndividualCustomerResponseDTO>(
      'post',
      `${environment.apiUrl}/individual-customers`,
      {
        body: body,
        withCredentials: this.configuration.withCredentials,
        headers: headers,
        observe: observe,
        reportProgress: reportProgress,
      }
    );
  }

  public deleteIndividualCustomer(
    id: string,
    observe?: 'body',
    reportProgress?: boolean
  ): Observable<any>;
  public deleteIndividualCustomer(
    id: string,
    observe?: 'response',
    reportProgress?: boolean
  ): Observable<HttpResponse<any>>;
  public deleteIndividualCustomer(
    id: string,
    observe?: 'events',
    reportProgress?: boolean
  ): Observable<HttpEvent<any>>;
  public deleteIndividualCustomer(id: string, observe: any = 'body', reportProgress: boolean = false): Observable<any> {
    if (id === null || id === undefined) {
      throw new Error('Required parameter id was null or undefined when calling deleteIndividualCustomer.');
    }

    let headers = this.defaultHeaders;
    let httpHeaderAccepts: string[] = [];
    const httpHeaderAcceptSelected: string | undefined = this.configuration.selectHeaderAccept(httpHeaderAccepts);
    if (httpHeaderAcceptSelected != undefined) {
      headers = headers.set('Accept', httpHeaderAcceptSelected);
    }

    const consumes: string[] = [];

    return this.httpClient.request<any>(
      'delete',
      `${environment.apiUrl}/individual-customers/${encodeURIComponent(String(id))}`,
      {
        withCredentials: this.configuration.withCredentials,
        headers: headers,
        observe: observe,
        reportProgress: reportProgress,
      }
    );
  }

  public getAllIndividualCustomers(
    observe?: 'body',
    reportProgress?: boolean
  ): Observable<Array<IndividualCustomerResponseDTO>>;
  public getAllIndividualCustomers(
    observe?: 'response',
    reportProgress?: boolean
  ): Observable<HttpResponse<Array<IndividualCustomerResponseDTO>>>;
  public getAllIndividualCustomers(
    observe?: 'events',
    reportProgress?: boolean
  ): Observable<HttpEvent<Array<IndividualCustomerResponseDTO>>>;
  public getAllIndividualCustomers(observe: any = 'body', reportProgress: boolean = false): Observable<any> {
    let headers = this.defaultHeaders;
    let httpHeaderAccepts: string[] = ['*/*'];
    const httpHeaderAcceptSelected: string | undefined = this.configuration.selectHeaderAccept(httpHeaderAccepts);
    if (httpHeaderAcceptSelected != undefined) {
      headers = headers.set('Accept', httpHeaderAcceptSelected);
    }

    const consumes: string[] = [];

    return this.httpClient.request<Array<IndividualCustomerResponseDTO>>(
      'get',
      `${environment.apiUrl}/individual-customers`,
      {
        withCredentials: this.configuration.withCredentials,
        headers: headers,
        observe: observe,
        reportProgress: reportProgress,
      }
    );
  }

  public getIndividualCustomerById(
    id: string,
    observe?: 'body',
    reportProgress?: boolean
  ): Observable<IndividualCustomerResponseDTO>;
  public getIndividualCustomerById(
    id: string,
    observe?: 'response',
    reportProgress?: boolean
  ): Observable<HttpResponse<IndividualCustomerResponseDTO>>;
  public getIndividualCustomerById(
    id: string,
    observe?: 'events',
    reportProgress?: boolean
  ): Observable<HttpEvent<IndividualCustomerResponseDTO>>;
  public getIndividualCustomerById(
    id: string,
    observe: any = 'body',
    reportProgress: boolean = false
  ): Observable<any> {
    if (id === null || id === undefined) {
      throw new Error('Required parameter id was null or undefined when calling getIndividualCustomerById.');
    }

    let headers = this.defaultHeaders;
    let httpHeaderAccepts: string[] = ['*/*'];
    const httpHeaderAcceptSelected: string | undefined = this.configuration.selectHeaderAccept(httpHeaderAccepts);
    if (httpHeaderAcceptSelected != undefined) {
      headers = headers.set('Accept', httpHeaderAcceptSelected);
    }

    const consumes: string[] = [];

    return this.httpClient.request<IndividualCustomerResponseDTO>(
      'get',
      `${environment.apiUrl}/individual-customers/${encodeURIComponent(String(id))}`,
      {
        withCredentials: this.configuration.withCredentials,
        headers: headers,
        observe: observe,
        reportProgress: reportProgress,
      }
    );
  }

  // Business Customer Methods
  public createBusinessCustomer(
    body: BusinessCustomerRequestDTO,
    observe?: 'body',
    reportProgress?: boolean
  ): Observable<BusinessCustomerResponseDTO>;
  public createBusinessCustomer(
    body: BusinessCustomerRequestDTO,
    observe?: 'response',
    reportProgress?: boolean
  ): Observable<HttpResponse<BusinessCustomerResponseDTO>>;
  public createBusinessCustomer(
    body: BusinessCustomerRequestDTO,
    observe?: 'events',
    reportProgress?: boolean
  ): Observable<HttpEvent<BusinessCustomerResponseDTO>>;
  public createBusinessCustomer(
    body: BusinessCustomerRequestDTO,
    observe: any = 'body',
    reportProgress: boolean = false
  ): Observable<any> {
    if (body === null || body === undefined) {
      throw new Error('Required parameter body was null or undefined when calling createBusinessCustomer.');
    }

    let headers = this.defaultHeaders;
    let httpHeaderAccepts: string[] = ['*/*'];
    const httpHeaderAcceptSelected: string | undefined = this.configuration.selectHeaderAccept(httpHeaderAccepts);
    if (httpHeaderAcceptSelected != undefined) {
      headers = headers.set('Accept', httpHeaderAcceptSelected);
    }

    const consumes: string[] = ['application/json'];
    const httpContentTypeSelected: string | undefined = this.configuration.selectHeaderContentType(consumes);
    if (httpContentTypeSelected != undefined) {
      headers = headers.set('Content-Type', httpContentTypeSelected);
    }

    return this.httpClient.request<BusinessCustomerResponseDTO>(
      'post',
      `${environment.apiUrl}/business-customers`,
      {
        body: body,
        withCredentials: this.configuration.withCredentials,
        headers: headers,
        observe: observe,
        reportProgress: reportProgress,
      }
    );
  }

  public deleteBusinessCustomer(
    id: string,
    observe?: 'body',
    reportProgress?: boolean
  ): Observable<any>;
  public deleteBusinessCustomer(
    id: string,
    observe?: 'response',
    reportProgress?: boolean
  ): Observable<HttpResponse<any>>;
  public deleteBusinessCustomer(
    id: string,
    observe?: 'events',
    reportProgress?: boolean
  ): Observable<HttpEvent<any>>;
  public deleteBusinessCustomer(id: string, observe: any = 'body', reportProgress: boolean = false): Observable<any> {
    if (id === null || id === undefined) {
      throw new Error('Required parameter id was null or undefined when calling deleteBusinessCustomer.');
    }

    let headers = this.defaultHeaders;
    let httpHeaderAccepts: string[] = [];
    const httpHeaderAcceptSelected: string | undefined = this.configuration.selectHeaderAccept(httpHeaderAccepts);
    if (httpHeaderAcceptSelected != undefined) {
      headers = headers.set('Accept', httpHeaderAcceptSelected);
    }

    const consumes: string[] = [];

    return this.httpClient.request<any>(
      'delete',
      `${environment.apiUrl}/business-customers/${encodeURIComponent(String(id))}`,
      {
        withCredentials: this.configuration.withCredentials,
        headers: headers,
        observe: observe,
        reportProgress: reportProgress,
      }
    );
  }

  public getAllBusinessCustomers(
    observe?: 'body',
    reportProgress?: boolean
  ): Observable<Array<BusinessCustomerResponseDTO>>;
  public getAllBusinessCustomers(
    observe?: 'response',
    reportProgress?: boolean
  ): Observable<HttpResponse<Array<BusinessCustomerResponseDTO>>>;
  public getAllBusinessCustomers(
    observe?: 'events',
    reportProgress?: boolean
  ): Observable<HttpEvent<Array<BusinessCustomerResponseDTO>>>;
  public getAllBusinessCustomers(observe: any = 'body', reportProgress: boolean = false): Observable<any> {
    let headers = this.defaultHeaders;
    let httpHeaderAccepts: string[] = ['*/*'];
    const httpHeaderAcceptSelected: string | undefined = this.configuration.selectHeaderAccept(httpHeaderAccepts);
    if (httpHeaderAcceptSelected != undefined) {
      headers = headers.set('Accept', httpHeaderAcceptSelected);
    }

    const consumes: string[] = [];

    return this.httpClient.request<Array<BusinessCustomerResponseDTO>>(
      'get',
      `${environment.apiUrl}/business-customers`,
      {
        withCredentials: this.configuration.withCredentials,
        headers: headers,
        observe: observe,
        reportProgress: reportProgress,
      }
    );
  }

  public getBusinessCustomerById(
    id: string,
    observe?: 'body',
    reportProgress?: boolean
  ): Observable<BusinessCustomerResponseDTO>;
  public getBusinessCustomerById(
    id: string,
    observe?: 'response',
    reportProgress?: boolean
  ): Observable<HttpResponse<BusinessCustomerResponseDTO>>;
  public getBusinessCustomerById(
    id: string,
    observe?: 'events',
    reportProgress?: boolean
  ): Observable<HttpEvent<BusinessCustomerResponseDTO>>;
  public getBusinessCustomerById(
    id: string,
    observe: any = 'body',
    reportProgress: boolean = false
  ): Observable<any> {
    if (id === null || id === undefined) {
      throw new Error('Required parameter id was null or undefined when calling getBusinessCustomerById.');
    }

    let headers = this.defaultHeaders;
    let httpHeaderAccepts: string[] = ['*/*'];
    const httpHeaderAcceptSelected: string | undefined = this.configuration.selectHeaderAccept(httpHeaderAccepts);
    if (httpHeaderAcceptSelected != undefined) {
      headers = headers.set('Accept', httpHeaderAcceptSelected);
    }

    const consumes: string[] = [];

    return this.httpClient.request<BusinessCustomerResponseDTO>(
      'get',
      `${environment.apiUrl}/business-customers/${encodeURIComponent(String(id))}`,
      {
        withCredentials: this.configuration.withCredentials,
        headers: headers,
        observe: observe,
        reportProgress: reportProgress,
      }
    );
  }

  // Utility methods
  getCustomerTypes(): { value: string; label: string }[] {
    return [
      { value: 'individual', label: 'Individual Customer' },
      { value: 'business', label: 'Business Customer' }
    ];
  }

  getCustomerDisplayName(customer: Customer): string {
    if ('firstName' in customer && 'lastName' in customer) {
      return `${customer.firstName} ${customer.lastName}`;
    } else if ('businessName' in customer) {
      return <string>customer.businessName;
    }
    return 'Unknown Customer';
  }

  isIndividualCustomer(customer: Customer): customer is IndividualCustomerResponseDTO {
    return 'firstName' in customer && 'lastName' in customer;
  }

  isBusinessCustomer(customer: Customer): customer is BusinessCustomerResponseDTO {
    return 'businessName' in customer;
  }
}
