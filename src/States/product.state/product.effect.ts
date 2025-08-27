import { inject, Injectable } from "@angular/core";
import { Actions, createEffect, ofType } from "@ngrx/effects";

import { Productdata } from "../../app/service/productdata";
import { loaddata, loaddataSucessfull } from "./product.raction";
import { delay, map, mergeMap } from "rxjs/operators";

import { ProductStructure } from "./product.model";


@Injectable()
export class ProductEffects {
    private actions$ = inject(Actions);
    constructor(private productservice: Productdata) {

    }
    loadproduts$=createEffect(() =>
        this.actions$.pipe(
            ofType(loaddata),
            mergeMap(()=>
            this.productservice.getdata().pipe(
                 delay(2000),
                map((response:ProductStructure[])=>
                loaddataSucessfull({myproducts:response})
                )
            )
            )
        )
    )

}