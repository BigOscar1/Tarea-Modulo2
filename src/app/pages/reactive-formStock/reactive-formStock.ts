import { ChangeDetectionStrategy, Component, inject, input, signal } from '@angular/core';
import { StackList } from '../../components/stackList/stackList';
import { StockService } from '../../services/stockService';
import { StockaddForm } from '../../components/stockaddForm/stockaddForm';
import { FormBuilder } from '@angular/forms';

@Component({
  selector: 'app-reactive-form-stock',
  imports: [StackList, StockaddForm],
  templateUrl: './reactive-formStock.html',
  styleUrl: './reactive-formStock.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class ReactiveFormStock {
  public name = signal('Fomulario Reactivo de Stock');
  public stockService = inject(StockService);

  stockList = input();


}
