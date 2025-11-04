import { ChangeDetectionStrategy, Component, output, signal } from '@angular/core';
import { Stock } from '../../interfaces/stock.interface';


@Component({
  selector: 'app-stock-add',
  imports: [],
  templateUrl: './stockAdd.html',
  styleUrl: './stockAdd.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StockAdd {
  stockAddTitle = signal<string>('Agregar Stock');
  public name = signal<string>('');
  public quantity = signal<number>(0);
  public existence = signal<number>(0);

  OnNewStock = output<Stock>();

  addStock() {
    const newStock: Stock = {
      id: Math.floor(Math.random() * 100),
      name: this.name(),
      quantity: this.quantity(),
      existence: this.existence(),
    };

    this.OnNewStock.emit(newStock);
    this.resetInputs();
  }

  resetInputs() {
    this.name.set('');
    this.quantity.set(0);
    this.existence.set(0);
  }
}

