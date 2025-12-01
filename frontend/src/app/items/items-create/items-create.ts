import { Component, inject } from '@angular/core';
import { FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ItemsService } from '../items';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-items-create',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './items-create.html',
  styleUrls: ['./items-create.css']
})
export class ItemsCreateComponent {

  private fb = inject(FormBuilder);
  private service = inject(ItemsService);
  private router = inject(Router);

  form = this.fb.nonNullable.group({
    name: ['', Validators.required],
    quantity: [0, [Validators.required, Validators.min(1)]],
    price: [0, [Validators.required, Validators.min(0.01)]]
  });

  submit() {
    if (this.form.invalid) return;

    this.service.createItem(this.form.value).subscribe(() => {
      this.router.navigate(['/items']);
    });
  }
}
