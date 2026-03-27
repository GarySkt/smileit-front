/* eslint-disable */
import { Injectable } from '@angular/core';
import { HttpClient, HttpResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { ApiConfiguration } from '../api-configuration';
import { RequestBuilder } from '../request-builder';
import { ToothCondition } from '../models/tooth-condition';

@Injectable({
  providedIn: 'root',
})
export class ToothConditionsService {
  constructor(
    private http: HttpClient,
    private config: ApiConfiguration
  ) {}

  private get rootUrl(): string {
    return this.config.rootUrl;
  }

  listToothConditions(): Observable<ToothCondition[]> {
    const rb = new RequestBuilder(this.rootUrl, '/tooth-conditions', 'get');
    return this.http.request(
        rb.build({ responseType: 'json', accept: 'application/json' })
    ).pipe(
        filter((r: any): r is HttpResponse<any> => r instanceof HttpResponse),
        map((r: HttpResponse<any>) => r.body.data as ToothCondition[])
    );
  }

  createToothCondition(condition: ToothCondition): Observable<ToothCondition> {
    const rb = new RequestBuilder(this.rootUrl, '/tooth-conditions', 'post');
    rb.body(condition, 'application/json');
    return this.http.request(
        rb.build({ responseType: 'json', accept: 'application/json' })
    ).pipe(
        filter((r: any): r is HttpResponse<any> => r instanceof HttpResponse),
        map((r: HttpResponse<any>) => r.body.data as ToothCondition)
    );
  }

  updateToothCondition(id: string, condition: Partial<ToothCondition>): Observable<ToothCondition> {
    const rb = new RequestBuilder(this.rootUrl, '/tooth-conditions/{id}', 'put');
    rb.path('id', id, {});
    rb.body(condition, 'application/json');
    return this.http.request(
        rb.build({ responseType: 'json', accept: 'application/json' })
    ).pipe(
        filter((r: any): r is HttpResponse<any> => r instanceof HttpResponse),
        map((r: HttpResponse<any>) => r.body.data as ToothCondition)
    );
  }

  deleteToothCondition(id: string): Observable<void> {
    const rb = new RequestBuilder(this.rootUrl, '/tooth-conditions/{id}', 'delete');
    rb.path('id', id, {});
    return this.http.request(
        rb.build({ responseType: 'text', accept: '*/*' })
    ).pipe(
        filter((r: any): r is HttpResponse<any> => r instanceof HttpResponse),
        map((r: HttpResponse<any>) => undefined)
    );
  }
}
