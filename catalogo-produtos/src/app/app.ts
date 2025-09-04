import { Component } from '@angular/core';
import { EstoqueComponent } from './produtos/estoque/estoque';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [EstoqueComponent],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class AppComponent {}

