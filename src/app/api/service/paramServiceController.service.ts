import { Inject, Injectable, Optional }                      from '@angular/core';
import { HttpClient, HttpHeaders, HttpParams,
         HttpResponse, HttpEvent }                           from '@angular/common/http';
import { CustomHttpUrlEncodingCodec }                        from '../encoder';

import { Observable }                                        from 'rxjs';

import { ParamServiceDto } from '../model/paramServiceDto';
import { ParamServiceResponseDTO } from '../model/paramServiceResponseDTO';

import { BASE_PATH, COLLECTION_FORMATS }                     from '../variables';
import { Configuration }                                     from '../configuration';
import {environment} from "../../../environment/environment";


@Injectable({
  providedIn: 'root'
})
export class ParamServiceControllerService {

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


    /**
     *
     *
     * @param body
     * @param observe set whether or not to return the data Observable as the body, response or events. defaults to returning the body.
     * @param reportProgress flag to report request and response progress.
     */
    public create5(body: ParamServiceDto, observe?: 'body', reportProgress?: boolean): Observable<ParamServiceResponseDTO>;
    public create5(body: ParamServiceDto, observe?: 'response', reportProgress?: boolean): Observable<HttpResponse<ParamServiceResponseDTO>>;
    public create5(body: ParamServiceDto, observe?: 'events', reportProgress?: boolean): Observable<HttpEvent<ParamServiceResponseDTO>>;
    public create5(body: ParamServiceDto, observe: any = 'body', reportProgress: boolean = false ): Observable<any> {

        if (body === null || body === undefined) {
            throw new Error('Required parameter body was null or undefined when calling create5.');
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

        return this.httpClient.request<ParamServiceResponseDTO>('post',`${environment.apiUrl}/param-services`,
            {
                body: body,
                withCredentials: this.configuration.withCredentials,
                headers: headers,
                observe: observe,
                reportProgress: reportProgress
            }
        );
    }

    /**
     *
     *
     * @param body
     * @param tmcode
     * @param sncode
     * @param observe set whether or not to return the data Observable as the body, response or events. defaults to returning the body.
     * @param reportProgress flag to report request and response progress.
     */
    public createWithCodes(body: ParamServiceDto, tmcode: string, sncode: string, observe?: 'body', reportProgress?: boolean): Observable<ParamServiceResponseDTO>;
    public createWithCodes(body: ParamServiceDto, tmcode: string, sncode: string, observe?: 'response', reportProgress?: boolean): Observable<HttpResponse<ParamServiceResponseDTO>>;
    public createWithCodes(body: ParamServiceDto, tmcode: string, sncode: string, observe?: 'events', reportProgress?: boolean): Observable<HttpEvent<ParamServiceResponseDTO>>;
    public createWithCodes(body: ParamServiceDto, tmcode: string, sncode: string, observe: any = 'body', reportProgress: boolean = false ): Observable<any> {

        if (body === null || body === undefined) {
            throw new Error('Required parameter body was null or undefined when calling createWithCodes.');
        }

        if (tmcode === null || tmcode === undefined) {
            throw new Error('Required parameter tmcode was null or undefined when calling createWithCodes.');
        }

        if (sncode === null || sncode === undefined) {
            throw new Error('Required parameter sncode was null or undefined when calling createWithCodes.');
        }

        let queryParameters = new HttpParams({encoder: new CustomHttpUrlEncodingCodec()});
        if (tmcode !== undefined && tmcode !== null) {
            queryParameters = queryParameters.set('tmcode', <any>tmcode);
        }
        if (sncode !== undefined && sncode !== null) {
            queryParameters = queryParameters.set('sncode', <any>sncode);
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

        return this.httpClient.request<ParamServiceResponseDTO>('post',`${environment.apiUrl}/param-services/create-with-codes`,
            {
                body: body,
                params: queryParameters,
                withCredentials: this.configuration.withCredentials,
                headers: headers,
                observe: observe,
                reportProgress: reportProgress
            }
        );
    }

    /**
     *
     *
     * @param id
     * @param observe set whether or not to return the data Observable as the body, response or events. defaults to returning the body.
     * @param reportProgress flag to report request and response progress.
     */
    public delete5(id: number, observe?: 'body', reportProgress?: boolean): Observable<any>;
    public delete5(id: number, observe?: 'response', reportProgress?: boolean): Observable<HttpResponse<any>>;
    public delete5(id: number, observe?: 'events', reportProgress?: boolean): Observable<HttpEvent<any>>;
    public delete5(id: number, observe: any = 'body', reportProgress: boolean = false ): Observable<any> {

        if (id === null || id === undefined) {
            throw new Error('Required parameter id was null or undefined when calling delete5.');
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

        return this.httpClient.request<any>('delete',`${environment.apiUrl}/param-services/${encodeURIComponent(String(id))}`,
            {
                withCredentials: this.configuration.withCredentials,
                headers: headers,
                observe: observe,
                reportProgress: reportProgress
            }
        );
    }

    /**
     *
     *
     * @param observe set whether or not to return the data Observable as the body, response or events. defaults to returning the body.
     * @param reportProgress flag to report request and response progress.
     */
    public getAll5(observe?: 'body', reportProgress?: boolean): Observable<Array<ParamServiceResponseDTO>>;
    public getAll5(observe?: 'response', reportProgress?: boolean): Observable<HttpResponse<Array<ParamServiceResponseDTO>>>;
    public getAll5(observe?: 'events', reportProgress?: boolean): Observable<HttpEvent<Array<ParamServiceResponseDTO>>>;
    public getAll5(observe: any = 'body', reportProgress: boolean = false ): Observable<any> {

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

        return this.httpClient.request<Array<ParamServiceResponseDTO>>('get',`${environment.apiUrl}/param-services`,
            {
                withCredentials: this.configuration.withCredentials,
                headers: headers,
                observe: observe,
                reportProgress: reportProgress
            }
        );
    }

    /**
     *
     *
     * @param id
     * @param observe set whether or not to return the data Observable as the body, response or events. defaults to returning the body.
     * @param reportProgress flag to report request and response progress.
     */
    public getById5(id: number, observe?: 'body', reportProgress?: boolean): Observable<ParamServiceResponseDTO>;
    public getById5(id: number, observe?: 'response', reportProgress?: boolean): Observable<HttpResponse<ParamServiceResponseDTO>>;
    public getById5(id: number, observe?: 'events', reportProgress?: boolean): Observable<HttpEvent<ParamServiceResponseDTO>>;
    public getById5(id: number, observe: any = 'body', reportProgress: boolean = false ): Observable<any> {

        if (id === null || id === undefined) {
            throw new Error('Required parameter id was null or undefined when calling getById5.');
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

        return this.httpClient.request<ParamServiceResponseDTO>('get',`${environment.apiUrl}/param-services/${encodeURIComponent(String(id))}`,
            {
                withCredentials: this.configuration.withCredentials,
                headers: headers,
                observe: observe,
                reportProgress: reportProgress
            }
        );
    }

    /**
     *
     *
     * @param tmcode
     * @param sncode
     * @param observe set whether or not to return the data Observable as the body, response or events. defaults to returning the body.
     * @param reportProgress flag to report request and response progress.
     */
    public getByTmcodeSncode(tmcode: string, sncode: string, observe?: 'body', reportProgress?: boolean): Observable<ParamServiceResponseDTO>;
    public getByTmcodeSncode(tmcode: string, sncode: string, observe?: 'response', reportProgress?: boolean): Observable<HttpResponse<ParamServiceResponseDTO>>;
    public getByTmcodeSncode(tmcode: string, sncode: string, observe?: 'events', reportProgress?: boolean): Observable<HttpEvent<ParamServiceResponseDTO>>;
    public getByTmcodeSncode(tmcode: string, sncode: string, observe: any = 'body', reportProgress: boolean = false ): Observable<any> {

        if (tmcode === null || tmcode === undefined) {
            throw new Error('Required parameter tmcode was null or undefined when calling getByTmcodeSncode.');
        }

        if (sncode === null || sncode === undefined) {
            throw new Error('Required parameter sncode was null or undefined when calling getByTmcodeSncode.');
        }

        let queryParameters = new HttpParams({encoder: new CustomHttpUrlEncodingCodec()});
        if (tmcode !== undefined && tmcode !== null) {
            queryParameters = queryParameters.set('tmcode', <any>tmcode);
        }
        if (sncode !== undefined && sncode !== null) {
            queryParameters = queryParameters.set('sncode', <any>sncode);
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

        return this.httpClient.request<ParamServiceResponseDTO>('get',`${environment.apiUrl}/param-services/search`,
            {
                params: queryParameters,
                withCredentials: this.configuration.withCredentials,
                headers: headers,
                observe: observe,
                reportProgress: reportProgress
            }
        );
    }

    /**
     *
     *
     * @param body
     * @param id
     * @param observe set whether or not to return the data Observable as the body, response or events. defaults to returning the body.
     * @param reportProgress flag to report request and response progress.
     */
    public update3(body: ParamServiceDto, id: number, observe?: 'body', reportProgress?: boolean): Observable<ParamServiceResponseDTO>;
    public update3(body: ParamServiceDto, id: number, observe?: 'response', reportProgress?: boolean): Observable<HttpResponse<ParamServiceResponseDTO>>;
    public update3(body: ParamServiceDto, id: number, observe?: 'events', reportProgress?: boolean): Observable<HttpEvent<ParamServiceResponseDTO>>;
    public update3(body: ParamServiceDto, id: number, observe: any = 'body', reportProgress: boolean = false ): Observable<any> {

        if (body === null || body === undefined) {
            throw new Error('Required parameter body was null or undefined when calling update3.');
        }

        if (id === null || id === undefined) {
            throw new Error('Required parameter id was null or undefined when calling update3.');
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

        return this.httpClient.request<ParamServiceResponseDTO>('put',`${environment.apiUrl}/param-services/${encodeURIComponent(String(id))}`,
            {
                body: body,
                withCredentials: this.configuration.withCredentials,
                headers: headers,
                observe: observe,
                reportProgress: reportProgress
            }
        );
    }

}
