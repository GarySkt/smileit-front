/* eslint-disable */
import { Injectable } from '@angular/core';
import { HttpClient, HttpResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { ApiConfiguration } from '../api-configuration';
import { RequestBuilder } from '../request-builder';
import { Patient } from '../models/patient';
import { StrictHttpResponse } from '../strict-http-response';

@Injectable({
  providedIn: 'root',
})
export class PacientesService {
  constructor(
    private http: HttpClient,
    private config: ApiConfiguration
  ) {}

  private get rootUrl(): string {
    return this.config.rootUrl;
  }

  listPatients(): Observable<Patient[]> {
    const rb = new RequestBuilder(this.rootUrl, '/patients', 'get');
    return this.http.request(
        rb.build({ responseType: 'json', accept: 'application/json' })
    ).pipe(
        filter((r: any): r is HttpResponse<any> => r instanceof HttpResponse),
        map((r: HttpResponse<any>) => r.body.data as Patient[])
    );
  }

  getPatient(id: string): Observable<Patient> {
    const rb = new RequestBuilder(this.rootUrl, '/patients/{id}', 'get');
    rb.path('id', id, {});
    return this.http.request(
        rb.build({ responseType: 'json', accept: 'application/json' })
    ).pipe(
        filter((r: any): r is HttpResponse<any> => r instanceof HttpResponse),
        map((r: HttpResponse<any>) => r.body.data as Patient)
    );
  }

  createPatient(patient: Patient): Observable<Patient> {
    const rb = new RequestBuilder(this.rootUrl, '/patients', 'post');
    rb.body(patient, 'application/json');
    return this.http.request(
        rb.build({ responseType: 'json', accept: 'application/json' })
    ).pipe(
        filter((r: any): r is HttpResponse<any> => r instanceof HttpResponse),
        map((r: HttpResponse<any>) => r.body.data as Patient)
    );
  }

  updatePatient(id: string, patient: Partial<Patient>): Observable<Patient> {
    const rb = new RequestBuilder(this.rootUrl, '/patients/{id}', 'patch');
    rb.path('id', id, {});
    rb.body(patient, 'application/json');
    return this.http.request(
        rb.build({ responseType: 'json', accept: 'application/json' })
    ).pipe(
        filter((r: any): r is HttpResponse<any> => r instanceof HttpResponse),
        map((r: HttpResponse<any>) => r.body.data as Patient)
    );
  }

  deletePatient(id: string): Observable<void> {
    const rb = new RequestBuilder(this.rootUrl, '/patients/{id}', 'delete');
    rb.path('id', id, {});
    return this.http.request(
        rb.build({ responseType: 'text', accept: '*/*' })
    ).pipe(
        filter((r: any): r is HttpResponse<any> => r instanceof HttpResponse),
        map((r: HttpResponse<any>) => undefined)
    );
  }
}
