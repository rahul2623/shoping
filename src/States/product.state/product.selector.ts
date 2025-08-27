import { createFeatureSelector, createSelector } from "@ngrx/store";
import { ProductState } from "./product.reducer";

export const selectProductState=createFeatureSelector<ProductState>('myproducts')


// Select all products
export const selectAllProducts = createSelector(
  selectProductState,
  (state: ProductState) => state.myproducts
);

// Select loading status
export const selectLoading = createSelector(
  selectProductState,
  (state: ProductState) => state.loading
);