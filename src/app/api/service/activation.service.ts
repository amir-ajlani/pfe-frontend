import { Inject, Injectable, Optional } from '@angular/core';
import { HttpClient, HttpHeaders, HttpParams, HttpResponse, HttpEvent } from '@angular/common/http';
import { CustomHttpUrlEncodingCodec } from '../encoder';
import { Observable } from 'rxjs';

import { FiberActivationRequest } from '../model/fiberActivationRequest';
import { FiberActivationResponse } from '../model/fiberActivationResponse';
import { FixeActivationRequest } from '../model/fixeActivationRequest';
import { FixeActivationResponse } from '../model/fixeActivationResponse';
import { BoxActivationRequest } from '../model/boxActivationRequest';
import { BoxActivationResponse } from '../model/boxActivationResponse';

import { BASE_PATH, COLLECTION_FORMATS } from '../variables';
import { Configuration } from '../configuration';
import {ActivationType} from "./api";
import {environment} from "../../../environment/environment";

@Injectable({
  providedIn: 'root'
})
export class ActivationService {

  protected basePath = 'http://localhost:9002';
  public defaultHeaders = new HttpHeaders();
  public configuration = new Configuration();

  constructor(protected httpClient: HttpClient, @Optional()@Inject(BASE_PATH) basePath: string, @Optional() configuration: Configuration) {
    if (basePath) {
      this.basePath = basePath;
    }
    if (configuration) {
      this.configuration = configuration;
      this.basePath = basePath || configuration.basePath || this.basePath;
    }
  }

  /**
   * @param consumes string[] mime-types
   * @return true: consumes contains 'multipart/form-data', false: otherwise
   */
  private canConsumeForm(consumes: string[]): boolean {
    const form = 'multipart/form-data';
    for (const consume of consumes) {
      if (form === consume) {
        return true;
      }
    }
    return false;
  }

  // ============ FIBER ACTIVATION METHODS ============

  public createFiberActivation(body: FiberActivationRequest, observe?: 'body', reportProgress?: boolean): Observable<FiberActivationResponse>;
  public createFiberActivation(body: FiberActivationRequest, observe?: 'response', reportProgress?: boolean): Observable<HttpResponse<FiberActivationResponse>>;
  public createFiberActivation(body: FiberActivationRequest, observe?: 'events', reportProgress?: boolean): Observable<HttpEvent<FiberActivationResponse>>;
  public createFiberActivation(body: FiberActivationRequest, observe: any = 'body', reportProgress: boolean = false ): Observable<any> {

    if (body === null || body === undefined) {
      throw new Error('Required parameter body was null or undefined when calling createFiberActivation.');
    }

    let headers = this.defaultHeaders;

    // to determine the Accept header
    let httpHeaderAccepts: string[] = [
      '*/*'
    ];
    const httpHeaderAcceptSelected: string | undefined = this.configuration.selectHeaderAccept(httpHeaderAccepts);
    if (httpHeaderAcceptSelected != undefined) {
      headers = headers.set('Accept', httpHeaderAcceptSelected);
    }

    // to determine the Content-Type header
    const consumes: string[] = [
      'application/json'
    ];
    const httpContentTypeSelected: string | undefined = this.configuration.selectHeaderContentType(consumes);
    if (httpContentTypeSelected != undefined) {
      headers = headers.set('Content-Type', httpContentTypeSelected);
    }

    return this.httpClient.request<FiberActivationResponse>('post',`${environment.apiUrl}/activations/fiber`,
      {
        body: body,
        withCredentials: this.configuration.withCredentials,
        headers: headers,
        observe: observe,
        reportProgress: reportProgress
      }
    );
  }

  public deleteFiberActivation(id: string, observe?: 'body', reportProgress?: boolean): Observable<any>;
  public deleteFiberActivation(id: string, observe?: 'response', reportProgress?: boolean): Observable<HttpResponse<any>>;
  public deleteFiberActivation(id: string, observe?: 'events', reportProgress?: boolean): Observable<HttpEvent<any>>;
  public deleteFiberActivation(id: string, observe: any = 'body', reportProgress: boolean = false ): Observable<any> {

    if (id === null || id === undefined) {
      throw new Error('Required parameter id was null or undefined when calling deleteFiberActivation.');
    }

    let headers = this.defaultHeaders;

    // to determine the Accept header
    let httpHeaderAccepts: string[] = [
    ];
    const httpHeaderAcceptSelected: string | undefined = this.configuration.selectHeaderAccept(httpHeaderAccepts);
    if (httpHeaderAcceptSelected != undefined) {
      headers = headers.set('Accept', httpHeaderAcceptSelected);
    }

    // to determine the Content-Type header
    const consumes: string[] = [
    ];

    return this.httpClient.request<any>('delete',`${environment.apiUrl}/activations/fiber/${encodeURIComponent(String(id))}`,
      {
        withCredentials: this.configuration.withCredentials,
        headers: headers,
        observe: observe,
        reportProgress: reportProgress
      }
    );
  }

  public getAllFiberActivations(observe?: 'body', reportProgress?: boolean): Observable<Array<FiberActivationResponse>>;
  public getAllFiberActivations(observe?: 'response', reportProgress?: boolean): Observable<HttpResponse<Array<FiberActivationResponse>>>;
  public getAllFiberActivations(observe?: 'events', reportProgress?: boolean): Observable<HttpEvent<Array<FiberActivationResponse>>>;
  public getAllFiberActivations(observe: any = 'body', reportProgress: boolean = false ): Observable<any> {

    let headers = this.defaultHeaders;

    // to determine the Accept header
    let httpHeaderAccepts: string[] = [
      '*/*'
    ];
    const httpHeaderAcceptSelected: string | undefined = this.configuration.selectHeaderAccept(httpHeaderAccepts);
    if (httpHeaderAcceptSelected != undefined) {
      headers = headers.set('Accept', httpHeaderAcceptSelected);
    }

    // to determine the Content-Type header
    const consumes: string[] = [
    ];

    return this.httpClient.request<Array<FiberActivationResponse>>('get',`${environment.apiUrl}/activations/fiber`,
      {
        withCredentials: this.configuration.withCredentials,
        headers: headers,
        observe: observe,
        reportProgress: reportProgress
      }
    );
  }

  public getFiberActivationByCustomerId(customerId: string, observe?: 'body', reportProgress?: boolean): Observable<Array<FiberActivationResponse>>;
  public getFiberActivationByCustomerId(customerId: string, observe?: 'response', reportProgress?: boolean): Observable<HttpResponse<Array<FiberActivationResponse>>>;
  public getFiberActivationByCustomerId(customerId: string, observe?: 'events', reportProgress?: boolean): Observable<HttpEvent<Array<FiberActivationResponse>>>;
  public getFiberActivationByCustomerId(customerId: string, observe: any = 'body', reportProgress: boolean = false ): Observable<any> {

    if (customerId === null || customerId === undefined) {
      throw new Error('Required parameter customerId was null or undefined when calling getFiberActivationByCustomerId.');
    }

    let queryParameters = new HttpParams({encoder: new CustomHttpUrlEncodingCodec()});
    if (customerId !== undefined && customerId !== null) {
      queryParameters = queryParameters.set('customerId', <any>customerId);
    }

    let headers = this.defaultHeaders;

    // to determine the Accept header
    let httpHeaderAccepts: string[] = [
      '*/*'
    ];
    const httpHeaderAcceptSelected: string | undefined = this.configuration.selectHeaderAccept(httpHeaderAccepts);
    if (httpHeaderAcceptSelected != undefined) {
      headers = headers.set('Accept', httpHeaderAcceptSelected);
    }

    // to determine the Content-Type header
    const consumes: string[] = [
    ];

    return this.httpClient.request<Array<FiberActivationResponse>>('get',`${environment.apiUrl}/activations/fiber/search/by-customer`,
      {
        params: queryParameters,
        withCredentials: this.configuration.withCredentials,
        headers: headers,
        observe: observe,
        reportProgress: reportProgress
      }
    );
  }

  public getFiberActivationById(id: string, observe?: 'body', reportProgress?: boolean): Observable<FiberActivationResponse>;
  public getFiberActivationById(id: string, observe?: 'response', reportProgress?: boolean): Observable<HttpResponse<FiberActivationResponse>>;
  public getFiberActivationById(id: string, observe?: 'events', reportProgress?: boolean): Observable<HttpEvent<FiberActivationResponse>>;
  public getFiberActivationById(id: string, observe: any = 'body', reportProgress: boolean = false ): Observable<any> {

    if (id === null || id === undefined) {
      throw new Error('Required parameter id was null or undefined when calling getFiberActivationById.');
    }

    let headers = this.defaultHeaders;

    // to determine the Accept header
    let httpHeaderAccepts: string[] = [
      '*/*'
    ];
    const httpHeaderAcceptSelected: string | undefined = this.configuration.selectHeaderAccept(httpHeaderAccepts);
    if (httpHeaderAcceptSelected != undefined) {
      headers = headers.set('Accept', httpHeaderAcceptSelected);
    }

    // to determine the Content-Type header
    const consumes: string[] = [
    ];

    return this.httpClient.request<FiberActivationResponse>('get',`${environment.apiUrl}/activations/fiber/${encodeURIComponent(String(id))}`,
      {
        withCredentials: this.configuration.withCredentials,
        headers: headers,
        observe: observe,
        reportProgress: reportProgress
      }
    );
  }

  public getFiberActivationByStatus(status: string, observe?: 'body', reportProgress?: boolean): Observable<Array<FiberActivationResponse>>;
  public getFiberActivationByStatus(status: string, observe?: 'response', reportProgress?: boolean): Observable<HttpResponse<Array<FiberActivationResponse>>>;
  public getFiberActivationByStatus(status: string, observe?: 'events', reportProgress?: boolean): Observable<HttpEvent<Array<FiberActivationResponse>>>;
  public getFiberActivationByStatus(status: string, observe: any = 'body', reportProgress: boolean = false ): Observable<any> {

    if (status === null || status === undefined) {
      throw new Error('Required parameter status was null or undefined when calling getFiberActivationByStatus.');
    }

    let queryParameters = new HttpParams({encoder: new CustomHttpUrlEncodingCodec()});
    if (status !== undefined && status !== null) {
      queryParameters = queryParameters.set('status', <any>status);
    }

    let headers = this.defaultHeaders;

    // to determine the Accept header
    let httpHeaderAccepts: string[] = [
      '*/*'
    ];
    const httpHeaderAcceptSelected: string | undefined = this.configuration.selectHeaderAccept(httpHeaderAccepts);
    if (httpHeaderAcceptSelected != undefined) {
      headers = headers.set('Accept', httpHeaderAcceptSelected);
    }

    // to determine the Content-Type header
    const consumes: string[] = [
    ];

    return this.httpClient.request<Array<FiberActivationResponse>>('get',`${environment.apiUrl}/activations/fiber/search/by-status`,
      {
        params: queryParameters,
        withCredentials: this.configuration.withCredentials,
        headers: headers,
        observe: observe,
        reportProgress: reportProgress
      }
    );
  }

  // ============ FIXE ACTIVATION METHODS ============

  public createFixeActivation(body: FixeActivationRequest, observe?: 'body', reportProgress?: boolean): Observable<FixeActivationResponse>;
  public createFixeActivation(body: FixeActivationRequest, observe?: 'response', reportProgress?: boolean): Observable<HttpResponse<FixeActivationResponse>>;
  public createFixeActivation(body: FixeActivationRequest, observe?: 'events', reportProgress?: boolean): Observable<HttpEvent<FixeActivationResponse>>;
  public createFixeActivation(body: FixeActivationRequest, observe: any = 'body', reportProgress: boolean = false ): Observable<any> {

    if (body === null || body === undefined) {
      throw new Error('Required parameter body was null or undefined when calling createFixeActivation.');
    }

    let headers = this.defaultHeaders;

    // to determine the Accept header
    let httpHeaderAccepts: string[] = [
      '*/*'
    ];
    const httpHeaderAcceptSelected: string | undefined = this.configuration.selectHeaderAccept(httpHeaderAccepts);
    if (httpHeaderAcceptSelected != undefined) {
      headers = headers.set('Accept', httpHeaderAcceptSelected);
    }

    // to determine the Content-Type header
    const consumes: string[] = [
      'application/json'
    ];
    const httpContentTypeSelected: string | undefined = this.configuration.selectHeaderContentType(consumes);
    if (httpContentTypeSelected != undefined) {
      headers = headers.set('Content-Type', httpContentTypeSelected);
    }

    return this.httpClient.request<FixeActivationResponse>('post',`${environment.apiUrl}/activations/fixe`,
      {
        body: body,
        withCredentials: this.configuration.withCredentials,
        headers: headers,
        observe: observe,
        reportProgress: reportProgress
      }
    );
  }

  public deleteFixeActivation(id: string, observe?: 'body', reportProgress?: boolean): Observable<any>;
  public deleteFixeActivation(id: string, observe?: 'response', reportProgress?: boolean): Observable<HttpResponse<any>>;
  public deleteFixeActivation(id: string, observe?: 'events', reportProgress?: boolean): Observable<HttpEvent<any>>;
  public deleteFixeActivation(id: string, observe: any = 'body', reportProgress: boolean = false ): Observable<any> {

    if (id === null || id === undefined) {
      throw new Error('Required parameter id was null or undefined when calling deleteFixeActivation.');
    }

    let headers = this.defaultHeaders;

    // to determine the Accept header
    let httpHeaderAccepts: string[] = [
    ];
    const httpHeaderAcceptSelected: string | undefined = this.configuration.selectHeaderAccept(httpHeaderAccepts);
    if (httpHeaderAcceptSelected != undefined) {
      headers = headers.set('Accept', httpHeaderAcceptSelected);
    }

    // to determine the Content-Type header
    const consumes: string[] = [
    ];

    return this.httpClient.request<any>('delete',`${environment.apiUrl}/activations/fixe/${encodeURIComponent(String(id))}`,
      {
        withCredentials: this.configuration.withCredentials,
        headers: headers,
        observe: observe,
        reportProgress: reportProgress
      }
    );
  }

  public getAllFixeActivations(observe?: 'body', reportProgress?: boolean): Observable<Array<FixeActivationResponse>>;
  public getAllFixeActivations(observe?: 'response', reportProgress?: boolean): Observable<HttpResponse<Array<FixeActivationResponse>>>;
  public getAllFixeActivations(observe?: 'events', reportProgress?: boolean): Observable<HttpEvent<Array<FixeActivationResponse>>>;
  public getAllFixeActivations(observe: any = 'body', reportProgress: boolean = false ): Observable<any> {

    let headers = this.defaultHeaders;

    // to determine the Accept header
    let httpHeaderAccepts: string[] = [
      '*/*'
    ];
    const httpHeaderAcceptSelected: string | undefined = this.configuration.selectHeaderAccept(httpHeaderAccepts);
    if (httpHeaderAcceptSelected != undefined) {
      headers = headers.set('Accept', httpHeaderAcceptSelected);
    }

    // to determine the Content-Type header
    const consumes: string[] = [
    ];

    return this.httpClient.request<Array<FixeActivationResponse>>('get',`${environment.apiUrl}/activations/fixe`,
      {
        withCredentials: this.configuration.withCredentials,
        headers: headers,
        observe: observe,
        reportProgress: reportProgress
      }
    );
  }

  public getFixeActivationById(id: string, observe?: 'body', reportProgress?: boolean): Observable<FixeActivationResponse>;
  public getFixeActivationById(id: string, observe?: 'response', reportProgress?: boolean): Observable<HttpResponse<FixeActivationResponse>>;
  public getFixeActivationById(id: string, observe?: 'events', reportProgress?: boolean): Observable<HttpEvent<FixeActivationResponse>>;
  public getFixeActivationById(id: string, observe: any = 'body', reportProgress: boolean = false ): Observable<any> {

    if (id === null || id === undefined) {
      throw new Error('Required parameter id was null or undefined when calling getFixeActivationById.');
    }

    let headers = this.defaultHeaders;

    // to determine the Accept header
    let httpHeaderAccepts: string[] = [
      '*/*'
    ];
    const httpHeaderAcceptSelected: string | undefined = this.configuration.selectHeaderAccept(httpHeaderAccepts);
    if (httpHeaderAcceptSelected != undefined) {
      headers = headers.set('Accept', httpHeaderAcceptSelected);
    }

    // to determine the Content-Type header
    const consumes: string[] = [
    ];

    return this.httpClient.request<FixeActivationResponse>('get',`${environment.apiUrl}/activations/fixe/${encodeURIComponent(String(id))}`,
      {
        withCredentials: this.configuration.withCredentials,
        headers: headers,
        observe: observe,
        reportProgress: reportProgress
      }
    );
  }

  // ============ BOX ACTIVATION METHODS ============

  public createBoxActivation(body: BoxActivationRequest, observe?: 'body', reportProgress?: boolean): Observable<BoxActivationResponse>;
  public createBoxActivation(body: BoxActivationRequest, observe?: 'response', reportProgress?: boolean): Observable<HttpResponse<BoxActivationResponse>>;
  public createBoxActivation(body: BoxActivationRequest, observe?: 'events', reportProgress?: boolean): Observable<HttpEvent<BoxActivationResponse>>;
  public createBoxActivation(body: BoxActivationRequest, observe: any = 'body', reportProgress: boolean = false ): Observable<any> {

    if (body === null || body === undefined) {
      throw new Error('Required parameter body was null or undefined when calling createBoxActivation.');
    }

    let headers = this.defaultHeaders;

    // to determine the Accept header
    let httpHeaderAccepts: string[] = [
      '*/*'
    ];
    const httpHeaderAcceptSelected: string | undefined = this.configuration.selectHeaderAccept(httpHeaderAccepts);
    if (httpHeaderAcceptSelected != undefined) {
      headers = headers.set('Accept', httpHeaderAcceptSelected);
    }

    // to determine the Content-Type header
    const consumes: string[] = [
      'application/json'
    ];
    const httpContentTypeSelected: string | undefined = this.configuration.selectHeaderContentType(consumes);
    if (httpContentTypeSelected != undefined) {
      headers = headers.set('Content-Type', httpContentTypeSelected);
    }

    return this.httpClient.request<BoxActivationResponse>('post',`${environment.apiUrl}/activations/box`,
      {
        body: body,
        withCredentials: this.configuration.withCredentials,
        headers: headers,
        observe: observe,
        reportProgress: reportProgress
      }
    );
  }

  public deleteBoxActivation(id: string, observe?: 'body', reportProgress?: boolean): Observable<any>;
  public deleteBoxActivation(id: string, observe?: 'response', reportProgress?: boolean): Observable<HttpResponse<any>>;
  public deleteBoxActivation(id: string, observe?: 'events', reportProgress?: boolean): Observable<HttpEvent<any>>;
  public deleteBoxActivation(id: string, observe: any = 'body', reportProgress: boolean = false ): Observable<any> {

    if (id === null || id === undefined) {
      throw new Error('Required parameter id was null or undefined when calling deleteBoxActivation.');
    }

    let headers = this.defaultHeaders;

    // to determine the Accept header
    let httpHeaderAccepts: string[] = [
    ];
    const httpHeaderAcceptSelected: string | undefined = this.configuration.selectHeaderAccept(httpHeaderAccepts);
    if (httpHeaderAcceptSelected != undefined) {
      headers = headers.set('Accept', httpHeaderAcceptSelected);
    }

    // to determine the Content-Type header
    const consumes: string[] = [
    ];

    return this.httpClient.request<any>('delete',`${environment.apiUrl}/activations/box/${encodeURIComponent(String(id))}`,
      {
        withCredentials: this.configuration.withCredentials,
        headers: headers,
        observe: observe,
        reportProgress: reportProgress
      }
    );
  }

  public getAllBoxActivations(observe?: 'body', reportProgress?: boolean): Observable<Array<BoxActivationResponse>>;
  public getAllBoxActivations(observe?: 'response', reportProgress?: boolean): Observable<HttpResponse<Array<BoxActivationResponse>>>;
  public getAllBoxActivations(observe?: 'events', reportProgress?: boolean): Observable<HttpEvent<Array<BoxActivationResponse>>>;
  public getAllBoxActivations(observe: any = 'body', reportProgress: boolean = false ): Observable<any> {

    let headers = this.defaultHeaders;

    // to determine the Accept header
    let httpHeaderAccepts: string[] = [
      '*/*'
    ];
    const httpHeaderAcceptSelected: string | undefined = this.configuration.selectHeaderAccept(httpHeaderAccepts);
    if (httpHeaderAcceptSelected != undefined) {
      headers = headers.set('Accept', httpHeaderAcceptSelected);
    }

    // to determine the Content-Type header
    const consumes: string[] = [
    ];

    return this.httpClient.request<Array<BoxActivationResponse>>('get',`${environment.apiUrl}/activations/box`,
      {
        withCredentials: this.configuration.withCredentials,
        headers: headers,
        observe: observe,
        reportProgress: reportProgress
      }
    );
  }

  public getBoxActivationById(id: string, observe?: 'body', reportProgress?: boolean): Observable<BoxActivationResponse>;
  public getBoxActivationById(id: string, observe?: 'response', reportProgress?: boolean): Observable<HttpResponse<BoxActivationResponse>>;
  public getBoxActivationById(id: string, observe?: 'events', reportProgress?: boolean): Observable<HttpEvent<BoxActivationResponse>>;
  public getBoxActivationById(id: string, observe: any = 'body', reportProgress: boolean = false ): Observable<any> {

    if (id === null || id === undefined) {
      throw new Error('Required parameter id was null or undefined when calling getBoxActivationById.');
    }

    let headers = this.defaultHeaders;

    // to determine the Accept header
    let httpHeaderAccepts: string[] = [
      '*/*'
    ];
    const httpHeaderAcceptSelected: string | undefined = this.configuration.selectHeaderAccept(httpHeaderAccepts);
    if (httpHeaderAcceptSelected != undefined) {
      headers = headers.set('Accept', httpHeaderAcceptSelected);
    }

    // to determine the Content-Type header
    const consumes: string[] = [
    ];

    return this.httpClient.request<BoxActivationResponse>('get',`${environment.apiUrl}/activations/box/${encodeURIComponent(String(id))}`,
      {
        withCredentials: this.configuration.withCredentials,
        headers: headers,
        observe: observe,
        reportProgress: reportProgress
      }
    );
  }
  // Utility methods
  getActivationTypes(): { value: ActivationType; label: string; icon: string }[] {
    return [
      { value: 'box', label: 'Box Activation', icon: 'ft-box' },
      { value: 'fiber', label: 'Fiber Activation', icon: 'ft-wifi' },
      { value: 'fixe', label: 'Fixe Activation', icon: 'ft-phone' }
    ];
  }

  getActivationStatusBadgeClass(status: string | undefined): string {
    if (!status) {
      return 'badge-secondary';
    }
    switch (status) {
      case 'PENDING': return 'badge-warning';
      case 'ACTIVE': return 'badge-success';
      case 'SUSPENDED': return 'badge-secondary';
      case 'CANCELLED': return 'badge-danger';
      default: return 'badge-secondary';
    }
  }

  getActivationTypeIcon(type: string | undefined): string {
    if (!type) {
      return 'ft-activity';
    }
    switch (type.toLowerCase()) {
      case 'box': return 'ft-box';
      case 'fiber': return 'ft-wifi';
      case 'fixe': return 'ft-phone';
      default: return 'ft-activity';
    }
  }

  getFixeActivationTypes(): { value: string; label: string }[] {
    return [
      { value: 'indoor', label: 'Indoor' },
      { value: 'outdoor', label: 'Outdoor' }
    ];
  }
}
