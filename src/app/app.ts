import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from './Component/navbar/navbar';
import { Slider } from './Component/slider/slider';
import { Products } from './Component/products/products';
import { Footer } from './Component/footer/footer';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet ,Navbar,Slider,Products,Footer],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('firstApp');
}
