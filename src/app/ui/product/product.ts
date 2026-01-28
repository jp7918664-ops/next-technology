import { ChangeDetectorRef, Component } from '@angular/core';
import { Apisevice } from '../../apisevice';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-product',
  imports: [RouterLink],
  templateUrl: './product.html',
  styleUrl: './product.css',
})
export class Product {

product:any[]=[];
constructor(private apiservice:Apisevice,private cdr:ChangeDetectorRef){}

ngOnInit(){
  this.apiservice.getproduct().subscribe((data:any)=>{ 
    this.cdr.detectChanges()
    this.product=data;

  });
}
  //cards=Array(6);
  //title=' lional messi'

 // description='mm'
   
 //card = [
   // {
     // name: 'messi',
   //   Image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS52QUB2R_-zdTPRc4A9AwboFDM1u8vUhwPMg&s'
  //  },
   // {
    //  name: 'messi',
    //  Image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRe1xWKU7cOOxjwM6hbSHgdH7DhaYz4fuy-FQ&s'
 //   }
 // ]

}