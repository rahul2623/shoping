import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { ProductStructure } from '../../States/product.state/product.model';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class Productdata {
  constructor(private apirequi:HttpClient){}
   getdata(): Observable<ProductStructure[]> {
    return this.apirequi.get<ProductStructure[]>("https://fakestoreapi.com/products");
  }
}

