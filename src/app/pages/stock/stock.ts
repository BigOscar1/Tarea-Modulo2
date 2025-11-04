import { ChangeDetectionStrategy, Component, inject, input } from '@angular/core';
import { StockAdd } from "../../components/stockAdd/stockAdd";
import { StackList } from "../../components/stackList/stackList";
import { StockService } from '../../services/stockService';

@Component({
  selector: 'app-stock',
  imports: [StockAdd, StackList],
  templateUrl: './stock.html',
  styleUrl: './stock.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class Stock {
  public stockService = inject(StockService);

  stockList = input();
}
