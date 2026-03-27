/* eslint-disable */
import { Injectable } from '@angular/core';
import { HttpClient, HttpResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { ApiConfiguration } from '../api-configuration';
import { RequestBuilder } from '../request-builder';
import { Diagnosis } from '../models/diagnosis';

@Injectable({
  providedIn: 'root',
})
export class DiagnosticosService {
  constructor(
    private http: HttpClient,
    private config: ApiConfiguration
  ) {}

  private get rootUrl(): string {
    return this.config.rootUrl;
  }

  listDiagnoses(): Observable<Diagnosis[]> {
    const rb = new RequestBuilder(this.rootUrl, '/diagnoses', 'get');
    return this.http.request(
        rb.build({ responseType: 'json', accept: 'application/json' })
    ).pipe(
        filter((r: any): r is HttpResponse<any> => r instanceof HttpResponse),
        map((r: HttpResponse<any>) => r.body.data as Diagnosis[])
    );
  }

  createDiagnosis(diagnosis: Diagnosis): Observable<Diagnosis> {
    const rb = new RequestBuilder(this.rootUrl, '/diagnoses', 'post');
    rb.body(diagnosis, 'application/json');
    return this.http.request(
        rb.build({ responseType: 'json', accept: 'application/json' })
    ).pipe(
        filter((r: any): r is HttpResponse<any> => r instanceof HttpResponse),
        map((r: HttpResponse<any>) => r.body.data as Diagnosis)
    );
  }

  updateDiagnosis(id: string, diagnosis: Partial<Diagnosis>): Observable<Diagnosis> {
    const rb = new RequestBuilder(this.rootUrl, '/diagnoses/{id}', 'put');
    rb.path('id', id, {});
    rb.body(diagnosis, 'application/json');
    return this.http.request(
        rb.build({ responseType: 'json', accept: 'application/json' })
    ).pipe(
        filter((r: any): r is HttpResponse<any> => r instanceof HttpResponse),
        map((r: HttpResponse<any>) => r.body.data as Diagnosis)
    );
  }

  deleteDiagnosis(id: string): Observable<void> {
    const rb = new RequestBuilder(this.rootUrl, '/diagnoses/{id}', 'delete');
    rb.path('id', id, {});
    return this.http.request(
        rb.build({ responseType: 'text', accept: '*/*' })
    ).pipe(
        filter((r: any): r is HttpResponse<any> => r instanceof HttpResponse),
        map((r: HttpResponse<any>) => undefined)
    );
  }
}
