import { Pipe, PipeTransform } from '@angular/core';
import { IProduct } from './model/interface';
@Pipe({
  name: 'filter'
})
export class FilterPipe implements PipeTransform {

  transform(value:IProduct[], searchProduct:string,searchCategory
    
    :string): IProduct[] {
    if(!value){
    return[]

    }
    return value.filter(product=>{
      return product.productName.toLowerCase().includes((searchProduct||"").toLowerCase())
      && product.category.toLowerCase().includes((searchCategory||"").toLowerCase())
    })
  }

}
