import { Component } from '@angular/core';
import { CommonModule, DecimalPipe } from '@angular/common';

@Component({
  selector: 'app-estoque',
  standalone: true, // importante para Angular 18+
  imports: [CommonModule, DecimalPipe],
  templateUrl: './estoque.html',
  styleUrls: ['./estoque.css']
})
export class EstoqueComponent {
  produtos = [
    { nome: 'Notebook', preco: 3500, estoque: 5 },
    { nome: 'Mouse', preco: 150, estoque: 0 },
    { nome: 'Monitor', preco: 1200, estoque: 8 },
  ];

  aumentarPrecos() {
    this.produtos = this.produtos.map(p => ({
      ...p,
      preco: p.preco * 1.1
    }));
  }

  diminuirPrecos() {
    this.produtos = this.produtos.map(p => ({
      ...p,
      preco: p.preco * 0.9
    }));
  }
}
