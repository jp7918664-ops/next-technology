import { ChangeDetectorRef, Component } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Apisevice } from '../../apisevice';

@Component({
  selector: 'app-singleview',
  imports: [],
  templateUrl: './singleview.html',
  styleUrl: './singleview.css',
})
export class Singleview {


singleproduct:any
constructor(private route:ActivatedRoute,private apiservice:Apisevice,private cdr:ChangeDetectorRef){}

ngOnInit()
{
  //parameter mapping
  const productid=this.route.snapshot.paramMap.get('titileid');
if(productid)
{
  this.apiservice.getsingleProducts(productid).subscribe((data:any)=>{
    this.singleproduct=data;
    console.log(data);
  });
}


}


}