import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Observable } from 'rxjs';
import { ProductStructure } from '../States/product.state/product.model';
import { Store } from '@ngrx/store';
import { selectAllProducts, selectLoading } from '../States/product.state/product.selector';
import { loaddata } from '../States/product.state/product.raction';
import { AsyncPipe, NgFor, NgIf } from '@angular/common';

@Component({
  selector: 'app-root',
  imports: [NgIf,NgFor,AsyncPipe],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('shoping');

  products$!: Observable<ProductStructure[]>;
  loading$!: Observable<boolean>;

  constructor(private mystore: Store) {}

  ngOnInit(): void {
    this.getDataFromState();
  }

  private getDataFromState(): void {
    this.products$ = this.mystore.select(selectAllProducts);
    this.loading$ = this.mystore.select(selectLoading);

    this.mystore.dispatch(loaddata());

    // For debugging: log actual values, not just the Observable
    this.products$.subscribe(data => console.log('Products from store:', data));
  }
}
