import { Component } from '@angular/core';
import { NavbarComponent } from './components/navbar/navbar.component';
import { MenuListComponent } from './components/menu-list/menu-list.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [NavbarComponent, MenuListComponent],
  template: `
    <app-navbar></app-navbar>
    <main>
      <app-menu-list></app-menu-list>
    </main>
  `
})
// Change this class name to AppComponent
export class AppComponent { 
  title = 'La Foodie';
}