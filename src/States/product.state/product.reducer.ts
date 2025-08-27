import { createReducer, on } from "@ngrx/store";
import { ProductStructure } from "./product.model";
import { loaddata, loaddataSucessfull } from "./product.raction";

export interface ProductState{
myproducts:ProductStructure[],
loading:boolean

}
export const initialState:ProductState={
myproducts:[],
loading:false
}

export const productreducer=createReducer(initialState,
    on(loaddata,state => ({
        ...state,
        loading:true
    })),
   on(loaddataSucessfull,(state,{myproducts})=>({
    ...state,
    myproducts,
    loading:false
   }))
)