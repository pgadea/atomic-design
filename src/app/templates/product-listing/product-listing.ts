import { Component, Input } from '@angular/core';
import { HeaderNavbarComponent } from '../../organisms/header-navbar/header-navbar';
import { NgFor, NgIf } from '@angular/common';


@Component({
  selector: 'app-product-listing-template',
  standalone: true,
  imports: [HeaderNavbarComponent, NgIf, NgFor],
  templateUrl: './product-listing.component.html',
  styleUrls: ['./product-listing.component.scss']
})
export class ProductListingTemplateComponent {
  /* Template-only inputs for layout text; real data will come in the Page */
  @Input() brand = 'Atomic Store';
  @Input() categories: string[] = ['All', 'Hoodies', 'Mugs', 'Stickers'];
  @Input() showSidebar = true;
}
