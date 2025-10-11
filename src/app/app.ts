// src/app/app.component.ts

import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { InvoiceViewerComponent } from './components/invoice-viewer/invoice-viewer.component';


@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, InvoiceViewerComponent],
  template: `
    <router-outlet></router-outlet>
    <app-invoice-viewer></app-invoice-viewer>
  `,
  styleUrls: ['./app.css'],
})
export class AppComponent {
  title = 'invoice-new';
}
