import { ChangeDetectionStrategy, Component, input, signal } from '@angular/core';
import { Stock } from '../../interfaces/stock.interface';

@Component({
  selector: 'app-stack-list',
  imports: [],
  templateUrl: './stackList.html',
  styleUrl: './stackList.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StackList {
  stockTitle = signal<string>('Listado del Stock');

  stockList = input.required<Stock[]>();
}
