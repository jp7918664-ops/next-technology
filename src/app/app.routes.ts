import { Routes } from '@angular/router';
import { Home } from './ui/home/home';
import { About } from './ui/about/about';
import { Cloudcomputing } from './ui/cloudcomputing/cloudcomputing';
import { CyberSecurity } from './ui/cyber-security/cyber-security';
import { Product } from './ui/product/product';
import { Dataengineering } from './ui/dataengineering/dataengineering';
import { Devops } from './ui/devops/devops';
import { GIS } from './ui/gis/gis';
import { Consulting } from './ui/consulting/consulting';
import { Contact } from './ui/contact/contact';
import { Singleview } from './ui/singleview/singleview';

export const routes: Routes = [
    {path:'home',component:Home},
    {path:'about',component:About},
    { path:'CloudComputing',component:Cloudcomputing},
    {path:'cyber-security',component:CyberSecurity},
    {path:'product',component:Product},
    {path:'dataengineering',component:Dataengineering},
    {path:'devops',component:Devops},
    {path:'GIS',component:GIS},
    {
        path:'consulting',component:Consulting
    },
    {path:'Contact',component:Contact},
    { path:'product',component:Product},
    { path:'singleview/:titileid',component:Singleview},

    
    
];
