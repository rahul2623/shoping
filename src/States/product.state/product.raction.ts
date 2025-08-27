import { createAction, props } from "@ngrx/store";
import { ProductStructure } from "./product.model";

 export const loaddata=createAction('[Product Data] Load Data of Products')
 export const loaddataSucessfull=createAction('[Load Data Sucess] Laoding Data is Sucessfull',
    props<{myproducts:ProductStructure[]}>()
)