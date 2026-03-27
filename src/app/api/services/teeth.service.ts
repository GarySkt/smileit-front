/* eslint-disable */
import { Injectable } from '@angular/core';
import { HttpClient, HttpResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { ApiConfiguration } from '../api-configuration';
import { RequestBuilder } from '../request-builder';
import { Tooth } from '../models/tooth';

@Injectable({
  providedIn: 'root',
})
export class TeethService {
  constructor(
    private http: HttpClient,
    private config: ApiConfiguration
  ) {}

  private get rootUrl(): string {
    return this.config.rootUrl;
  }

  listTeeth(): Observable<Tooth[]> {
    const rb = new RequestBuilder(this.rootUrl, '/teeth', 'get');
    return this.http.request(
        rb.build({ responseType: 'json', accept: 'application/json' })
    ).pipe(
        filter((r: any): r is HttpResponse<any> => r instanceof HttpResponse),
        map((r: HttpResponse<any>) => r.body.data as Tooth[])
    );
  }

  createTooth(tooth: Tooth): Observable<Tooth> {
    const rb = new RequestBuilder(this.rootUrl, '/teeth', 'post');
    rb.body(tooth, 'application/json');
    return this.http.request(
        rb.build({ responseType: 'json', accept: 'application/json' })
    ).pipe(
        filter((r: any): r is HttpResponse<any> => r instanceof HttpResponse),
        map((r: HttpResponse<any>) => r.body.data as Tooth)
    );
  }

  updateTooth(id: string, tooth: Partial<Tooth>): Observable<Tooth> {
    const rb = new RequestBuilder(this.rootUrl, '/teeth/{id}', 'put');
    rb.path('id', id, {});
    rb.body(tooth, 'application/json');
    return this.http.request(
        rb.build({ responseType: 'json', accept: 'application/json' })
    ).pipe(
        filter((r: any): r is HttpResponse<any> => r instanceof HttpResponse),
        map((r: HttpResponse<any>) => r.body.data as Tooth)
    );
  }

  deleteTooth(id: string): Observable<void> {
    const rb = new RequestBuilder(this.rootUrl, '/teeth/{id}', 'delete');
    rb.path('id', id, {});
    return this.http.request(
        rb.build({ responseType: 'text', accept: '*/*' })
    ).pipe(
        filter((r: any): r is HttpResponse<any> => r instanceof HttpResponse),
        map((r: HttpResponse<any>) => undefined)
    );
  }
}
