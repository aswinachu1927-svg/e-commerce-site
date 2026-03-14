import { ChangeDetectorRef, Component } from '@angular/core';
import { Card } from "../card/card";
import { ApiService } from '../api-service';

@Component({
  selector: 'app-products',
  imports: [Card],
  templateUrl: './products.html',
  styleUrl: './products.css',
})
export class Product {
  products: any[] = [];
  
constructor(private apiservice: ApiService,private cdr: ChangeDetectorRef) {}
   
   ngOnInit() {
         this.apiservice.getproducts().subscribe((data: any) => {
          this.products = data;
          this.cdr.detectChanges();
         });
    
   }
}