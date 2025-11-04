import { ChangeDetectionStrategy, Component, inject, output } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Stock } from '../../interfaces/stock.interface';

@Component({
  selector: 'app-stockadd-form',
  imports: [ReactiveFormsModule],
  templateUrl: './stockaddForm.html',
  styleUrl: './stockaddForm.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StockaddForm {
  private fb = inject(FormBuilder);

  public myForm = this.fb.group({
    product: ['', [Validators.required, Validators.minLength(5)]],
    quantity: [0, [Validators.required, Validators.min(0)]],
    existence: [0, [Validators.required, Validators.min(0), Validators.max(1)]],
  });

  OnNewStock = output<Stock>();

  guardar() {
    if (this.myForm.valid) {
      const newStock: Stock = {
        id: Math.floor(Math.random() * 100),
        name: this.myForm.value.product || 'Sin nombre',
        quantity: this.myForm.value.quantity || 0,
        existence: this.myForm.value.existence || 0,
      };
      this.OnNewStock.emit(newStock);
      this.myForm.reset();
    } else {
      this.myForm.markAllAsTouched();
    }
  }
}
