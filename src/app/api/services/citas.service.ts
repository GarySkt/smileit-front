/* eslint-disable */
import { Injectable } from '@angular/core';
import { HttpClient, HttpResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { ApiConfiguration } from '../api-configuration';
import { RequestBuilder } from '../request-builder';
import { Appointment } from '../models/appointment';
import { AppointmentReason } from '../models/appointment-reason';

@Injectable({
  providedIn: 'root',
})
export class CitasService {
  constructor(
    private http: HttpClient,
    private config: ApiConfiguration
  ) {}

  private get rootUrl(): string {
    return this.config.rootUrl;
  }

  listAppointments(): Observable<Appointment[]> {
    const rb = new RequestBuilder(this.rootUrl, '/appointments', 'get');
    return this.http.request(
        rb.build({ responseType: 'json', accept: 'application/json' })
    ).pipe(
        filter((r: any): r is HttpResponse<any> => r instanceof HttpResponse),
        map((r: HttpResponse<any>) => r.body.data as Appointment[])
    );
  }

  createAppointment(appointment: Appointment): Observable<Appointment> {
    const rb = new RequestBuilder(this.rootUrl, '/appointments', 'post');
    rb.body(appointment, 'application/json');
    return this.http.request(
        rb.build({ responseType: 'json', accept: 'application/json' })
    ).pipe(
        filter((r: any): r is HttpResponse<any> => r instanceof HttpResponse),
        map((r: HttpResponse<any>) => r.body.data as Appointment)
    );
  }

  updateAppointment(id: string, appointment: Partial<Appointment>): Observable<Appointment> {
    const rb = new RequestBuilder(this.rootUrl, '/appointments/{id}', 'patch');
    rb.path('id', id, {});
    rb.body(appointment, 'application/json');
    return this.http.request(
        rb.build({ responseType: 'json', accept: 'application/json' })
    ).pipe(
        filter((r: any): r is HttpResponse<any> => r instanceof HttpResponse),
        map((r: HttpResponse<any>) => r.body.data as Appointment)
    );
  }

  deleteAppointment(id: string): Observable<void> {
    const rb = new RequestBuilder(this.rootUrl, '/appointments/{id}', 'delete');
    rb.path('id', id, {});
    return this.http.request(
        rb.build({ responseType: 'text', accept: '*/*' })
    ).pipe(
        filter((r: any): r is HttpResponse<any> => r instanceof HttpResponse),
        map((r: HttpResponse<any>) => undefined)
    );
  }

  listReasons(): Observable<AppointmentReason[]> {
    const rb = new RequestBuilder(this.rootUrl, '/appointment-reasons', 'get');
    return this.http.request(
        rb.build({ responseType: 'json', accept: 'application/json' })
    ).pipe(
        filter((r: any): r is HttpResponse<any> => r instanceof HttpResponse),
        map((r: HttpResponse<any>) => r.body.data as AppointmentReason[])
    );
  }

  createReason(reason: AppointmentReason): Observable<AppointmentReason> {
    const rb = new RequestBuilder(this.rootUrl, '/appointment-reasons', 'post');
    rb.body(reason, 'application/json');
    return this.http.request(
        rb.build({ responseType: 'json', accept: 'application/json' })
    ).pipe(
        filter((r: any): r is HttpResponse<any> => r instanceof HttpResponse),
        map((r: HttpResponse<any>) => r.body.data as AppointmentReason)
    );
  }

  updateReason(id: string, reason: Partial<AppointmentReason>): Observable<AppointmentReason> {
    const rb = new RequestBuilder(this.rootUrl, '/appointment-reasons/{id}', 'put');
    rb.path('id', id, {});
    rb.body(reason, 'application/json');
    return this.http.request(
        rb.build({ responseType: 'json', accept: 'application/json' })
    ).pipe(
        filter((r: any): r is HttpResponse<any> => r instanceof HttpResponse),
        map((r: HttpResponse<any>) => r.body.data as AppointmentReason)
    );
  }

  deleteReason(id: string): Observable<void> {
    const rb = new RequestBuilder(this.rootUrl, '/appointment-reasons/{id}', 'delete');
    rb.path('id', id, {});
    return this.http.request(
        rb.build({ responseType: 'text', accept: '*/*' })
    ).pipe(
        filter((r: any): r is HttpResponse<any> => r instanceof HttpResponse),
        map((r: HttpResponse<any>) => undefined)
    );
  }
}
