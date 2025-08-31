import { Component } from '@angular/core';
import { SearchBoxComponent } from './molecules/search-box/search-box';

@Component({
  selector: 'app-root',
  imports: [SearchBoxComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
 onSearch(query: string) {
    console.log('Searching for:', query);
  }

}
