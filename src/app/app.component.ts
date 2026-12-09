import { Component ,OnInit} from '@angular/core';
import { IProduct } from './model/interface';
import { productsarr } from './const/data';
@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  
  title = 'filter-pipe-task2';
  productsarr:Array<IProduct>=[];
  searchCategory="";
  searchProduct="";

constructor(){}

ngOnInit():void{
  this.productsarr=productsarr

}
}
