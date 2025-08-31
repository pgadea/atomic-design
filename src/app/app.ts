import { Component, signal } from '@angular/core';
import { ButtonComponent } from './atoms/button/button.component';

@Component({
  selector: 'app-root',
  imports: [ButtonComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  isDeleting = false;

  onBuy()    { console.log('BUY pressed'); }
  onCancel() { console.log('CANCEL pressed'); }
  onDelete() {
    if (this.isDeleting) return;
    this.isDeleting = true;
    setTimeout(() => { 
      console.log('DELETE done'); 
      this.isDeleting = false; 
    }, 1000);
  }

}
