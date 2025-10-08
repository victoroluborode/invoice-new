// src/app/app.component.ts

import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
// 1. Check this import path is correct!


@Component({
  selector: 'app-root',
  standalone: true,
  // 2. Ensure InvoiceViewerComponent is listed here:
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrls: ['./app.css'],
})
export class AppComponent {
  title = 'invoice-new';
}
