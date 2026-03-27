/* eslint-disable */
import { Injectable } from '@angular/core';
import { HttpClient, HttpResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { ApiConfiguration } from '../api-configuration';
import { RequestBuilder } from '../request-builder';
import { ToothSurface } from '../models/tooth-surface';

@Injectable({
  providedIn: 'root',
})
export class ToothSurfacesService {
  constructor(
    private http: HttpClient,
    private config: ApiConfiguration
  ) {}

  private get rootUrl(): string {
    return this.config.rootUrl;
  }

  listToothSurfaces(): Observable<ToothSurface[]> {
    const rb = new RequestBuilder(this.rootUrl, '/tooth-surfaces', 'get');
    return this.http.request(
        rb.build({ responseType: 'json', accept: 'application/json' })
    ).pipe(
        filter((r: any): r is HttpResponse<any> => r instanceof HttpResponse),
        map((r: HttpResponse<any>) => r.body.data as ToothSurface[])
    );
  }

  createToothSurface(surface: ToothSurface): Observable<ToothSurface> {
    const rb = new RequestBuilder(this.rootUrl, '/tooth-surfaces', 'post');
    rb.body(surface, 'application/json');
    return this.http.request(
        rb.build({ responseType: 'json', accept: 'application/json' })
    ).pipe(
        filter((r: any): r is HttpResponse<any> => r instanceof HttpResponse),
        map((r: HttpResponse<any>) => r.body.data as ToothSurface)
    );
  }

  updateToothSurface(id: string, surface: Partial<ToothSurface>): Observable<ToothSurface> {
    const rb = new RequestBuilder(this.rootUrl, '/tooth-surfaces/{id}', 'put');
    rb.path('id', id, {});
    rb.body(surface, 'application/json');
    return this.http.request(
        rb.build({ responseType: 'json', accept: 'application/json' })
    ).pipe(
        filter((r: any): r is HttpResponse<any> => r instanceof HttpResponse),
        map((r: HttpResponse<any>) => r.body.data as ToothSurface)
    );
  }

  deleteToothSurface(id: string): Observable<void> {
    const rb = new RequestBuilder(this.rootUrl, '/tooth-surfaces/{id}', 'delete');
    rb.path('id', id, {});
    return this.http.request(
        rb.build({ responseType: 'text', accept: '*/*' })
    ).pipe(
        filter((r: any): r is HttpResponse<any> => r instanceof HttpResponse),
        map((r: HttpResponse<any>) => undefined)
    );
  }
}
