
import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Quotes } from '../models/quotes';

@Injectable({
  providedIn: 'root',
})
export class Quote {
  private http = inject(HttpClient);
  // api url 
  private apiUrl = 'https://dummyjson.com/quotes/random';

  // method to call the api
  getQuote(): Observable<Quotes> {
    return this.http.get<Quotes>(this.apiUrl);
  }
}
