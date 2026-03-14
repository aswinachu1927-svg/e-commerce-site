import { Component } from '@angular/core';
import { Carousel } from "../carousel/carousel";
import { Contact } from '../contact/contact';
import { Product } from '../products/products';
import { Accordion } from "../accordion/accordion";
import { Details } from "../details/details";

@Component({
  selector: 'app-home',
  imports: [Carousel, Accordion],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {}
