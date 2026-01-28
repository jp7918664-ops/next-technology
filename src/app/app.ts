import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from './ui/navbar/navbar';
import { routes } from './app.routes';
import { Footer } from './ui/footer/footer';
import { Singleview } from './ui/singleview/singleview';

@Component({
  selector: 'app-root',
  imports: [Navbar,RouterOutlet,Footer],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('NestTechPark');
}
