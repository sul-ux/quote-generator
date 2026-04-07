import { Component, inject, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Quote } from './services/quote';
import { Quotes } from './models/quotes';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('quote-generator');
  // declare our service 
  private quoteService = inject(Quote);

  // here create a single/ object to store the quote
  quote = signal<Quotes|null>(null);
  isLoading = signal<boolean>(false);

  // ngOnint call the api when the app is loaded
  ngOnInit(){
    this.fetchQuote();
  }

  // function to call the api
  fetchQuote() {
    this.isLoading.set(true);
    console.log('hello ');
    
    this.quoteService.getQuote().subscribe({
      next:(response)=>{
        console.log(response);
        this.quote.set(response);
        this.isLoading.set(false);
        
        
      },
      error:(err)=>{
        console.error('API Error:', err); // This will tell us if it's a 404, CORS, or Network error
      this.isLoading.set(false);
      }
    });
    console.log(this.quote());
    
  }
}
