/* eslint-disable */
import { Injectable } from '@angular/core';
import { HttpClient, HttpResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { ApiConfiguration } from '../api-configuration';
import { RequestBuilder } from '../request-builder';
import { Habit } from '../models/habit';

@Injectable({
  providedIn: 'root',
})
export class HabitosService {
  constructor(
    private http: HttpClient,
    private config: ApiConfiguration
  ) {}

  private get rootUrl(): string {
    return this.config.rootUrl;
  }

  listHabits(): Observable<Habit[]> {
    const rb = new RequestBuilder(this.rootUrl, '/habits', 'get');
    return this.http.request(
        rb.build({ responseType: 'json', accept: 'application/json' })
    ).pipe(
        filter((r: any): r is HttpResponse<any> => r instanceof HttpResponse),
        map((r: HttpResponse<any>) => r.body.data as Habit[])
    );
  }

  createHabit(habit: Habit): Observable<Habit> {
    const rb = new RequestBuilder(this.rootUrl, '/habits', 'post');
    rb.body(habit, 'application/json');
    return this.http.request(
        rb.build({ responseType: 'json', accept: 'application/json' })
    ).pipe(
        filter((r: any): r is HttpResponse<any> => r instanceof HttpResponse),
        map((r: HttpResponse<any>) => r.body.data as Habit)
    );
  }

  updateHabit(id: string, habit: Partial<Habit>): Observable<Habit> {
    const rb = new RequestBuilder(this.rootUrl, '/habits/{id}', 'put');
    rb.path('id', id, {});
    rb.body(habit, 'application/json');
    return this.http.request(
        rb.build({ responseType: 'json', accept: 'application/json' })
    ).pipe(
        filter((r: any): r is HttpResponse<any> => r instanceof HttpResponse),
        map((r: HttpResponse<any>) => r.body.data as Habit)
    );
  }

  deleteHabit(id: string): Observable<void> {
    const rb = new RequestBuilder(this.rootUrl, '/habits/{id}', 'delete');
    rb.path('id', id, {});
    return this.http.request(
        rb.build({ responseType: 'text', accept: '*/*' })
    ).pipe(
        filter((r: any): r is HttpResponse<any> => r instanceof HttpResponse),
        map((r: HttpResponse<any>) => undefined)
    );
  }
}
