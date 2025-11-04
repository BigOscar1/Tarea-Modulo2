import { effect, Injectable, signal } from '@angular/core';
import { Stock } from '../interfaces/stock.interface';

@Injectable({
  providedIn: 'root',
})
export class StockService {
  constructor() {}

  // stockList = signal<Stock[]>([
  //   { id: 1, name: 'Producto A', quantity: 10 },
  //   { id: 2, name: 'Producto B', quantity: 5 },
  //   { id: 3, name: 'Producto C', quantity: 20 },
  //   { id: 4, name: 'Producto D', quantity: 15 },
  //   { id: 5, name: 'Producto E', quantity: 8 },
  //   { id: 6, name: 'Producto F', quantity: 12 },
  //   { id: 7, name: 'Producto G', quantity: 7 },
  //   { id: 8, name: 'Producto H', quantity: 14 },
  //   { id: 9, name: 'Producto I', quantity: 6 },
  //   { id: 10, name: 'Producto J', quantity: 9 },
  // ]);

  stockList = signal<Stock[]>(loadFromlocalStorage());

  saveStocksInLocalStorage = effect(() => {
    localStorage.setItem('stocks', JSON.stringify(this.stockList()));
  });

  addStock(stockItem: Stock) {
    this.stockList.update((currentStock) => [...currentStock, stockItem]);
  }
}

function loadFromlocalStorage() {
  const stock = localStorage.getItem('stocks');
  return stock ? JSON.parse(stock) : [];
}
