import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Product } from './products/products';
import { Contact } from './contact/contact';
import { Details } from './details/details';

export const routes: Routes = [
    {path:'',component:Home},
    {path:'Products',component:Product},
    {path:'Contact',component:Contact},
    {path:'Details/:id',component:Details},
];
