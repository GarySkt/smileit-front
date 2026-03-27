/* eslint-disable */
import { Injectable } from '@angular/core';
import { HttpClient, HttpResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { ApiConfiguration } from '../api-configuration';
import { RequestBuilder } from '../request-builder';
import { Treatment } from '../models/treatment';

@Injectable({
  providedIn: 'root',
})
export class TreatmentsService {
  constructor(
    private http: HttpClient,
    private config: ApiConfiguration
  ) {}

  private get rootUrl(): string {
    return this.config.rootUrl;
  }

  listTreatments(): Observable<Treatment[]> {
    const rb = new RequestBuilder(this.rootUrl, '/treatments', 'get');
    return this.http.request(
        rb.build({ responseType: 'json', accept: 'application/json' })
    ).pipe(
        filter((r: any): r is HttpResponse<any> => r instanceof HttpResponse),
        map((r: HttpResponse<any>) => r.body.data as Treatment[])
    );
  }

  createTreatment(treatment: Treatment): Observable<Treatment> {
    const rb = new RequestBuilder(this.rootUrl, '/treatments', 'post');
    rb.body(treatment, 'application/json');
    return this.http.request(
        rb.build({ responseType: 'json', accept: 'application/json' })
    ).pipe(
        filter((r: any): r is HttpResponse<any> => r instanceof HttpResponse),
        map((r: HttpResponse<any>) => r.body.data as Treatment)
    );
  }

  updateTreatment(id: string, treatment: Partial<Treatment>): Observable<Treatment> {
    const rb = new RequestBuilder(this.rootUrl, '/treatments/{id}', 'put');
    rb.path('id', id, {});
    rb.body(treatment, 'application/json');
    return this.http.request(
        rb.build({ responseType: 'json', accept: 'application/json' })
    ).pipe(
        filter((r: any): r is HttpResponse<any> => r instanceof HttpResponse),
        map((r: HttpResponse<any>) => r.body.data as Treatment)
    );
  }

  deleteTreatment(id: string): Observable<void> {
    const rb = new RequestBuilder(this.rootUrl, '/treatments/{id}', 'delete');
    rb.path('id', id, {});
    return this.http.request(
        rb.build({ responseType: 'text', accept: '*/*' })
    ).pipe(
        filter((r: any): r is HttpResponse<any> => r instanceof HttpResponse),
        map((r: HttpResponse<any>) => undefined)
    );
  }
}
