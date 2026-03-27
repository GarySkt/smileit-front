/* eslint-disable */
import { Injectable } from '@angular/core';
import { HttpClient, HttpResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { ApiConfiguration } from '../api-configuration';
import { RequestBuilder } from '../request-builder';
import { Product } from '../models/product';

@Injectable({
  providedIn: 'root',
})
export class ProductosService {
  constructor(
    private http: HttpClient,
    private config: ApiConfiguration
  ) {}

  private get rootUrl(): string {
    return this.config.rootUrl;
  }

  listProducts(): Observable<Product[]> {
    const rb = new RequestBuilder(this.rootUrl, '/products', 'get');
    return this.http.request(
        rb.build({ responseType: 'json', accept: 'application/json' })
    ).pipe(
        filter((r: any): r is HttpResponse<any> => r instanceof HttpResponse),
        map((r: HttpResponse<any>) => r.body.data as Product[])
    );
  }

  createProduct(product: Product): Observable<Product> {
    const rb = new RequestBuilder(this.rootUrl, '/products', 'post');
    rb.body(product, 'application/json');
    return this.http.request(
        rb.build({ responseType: 'json', accept: 'application/json' })
    ).pipe(
        filter((r: any): r is HttpResponse<any> => r instanceof HttpResponse),
        map((r: HttpResponse<any>) => r.body.data as Product)
    );
  }

  updateProduct(id: string, product: Partial<Product>): Observable<Product> {
    const rb = new RequestBuilder(this.rootUrl, '/products/{id}', 'put');
    rb.path('id', id, {});
    rb.body(product, 'application/json');
    return this.http.request(
        rb.build({ responseType: 'json', accept: 'application/json' })
    ).pipe(
        filter((r: any): r is HttpResponse<any> => r instanceof HttpResponse),
        map((r: HttpResponse<any>) => r.body.data as Product)
    );
  }

  deleteProduct(id: string): Observable<void> {
    const rb = new RequestBuilder(this.rootUrl, '/products/{id}', 'delete');
    rb.path('id', id, {});
    return this.http.request(
        rb.build({ responseType: 'text', accept: '*/*' })
    ).pipe(
        filter((r: any): r is HttpResponse<any> => r instanceof HttpResponse),
        map((r: HttpResponse<any>) => undefined)
    );
  }
}
