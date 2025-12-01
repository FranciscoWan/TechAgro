import { Component, inject, OnInit } from '@angular/core';
import { FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { ItemsService } from '../items';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-items-edit',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './items-edit.html',
  styleUrls: ['./items-edit.css']
})
export class ItemsEditComponent implements OnInit {

  private fb = inject(FormBuilder);
  private route = inject(ActivatedRoute);
  private service = inject(ItemsService);
  private router = inject(Router);

  id!: number;

  form = this.fb.nonNullable.group({
    name: ['', Validators.required],
    quantity: [0, [Validators.required, Validators.min(1)]],
    price: [0, [Validators.required, Validators.min(0.01)]],
  });

  ngOnInit() {
    this.id = Number(this.route.snapshot.paramMap.get('id'));
    this.service.getItem(this.id).subscribe(item => {
      this.form.patchValue(item);
    });
  }

  submit() {
    if (this.form.invalid) return;
    this.service.updateItem(this.id, this.form.value).subscribe(() => {
      this.router.navigate(['/items']);
    });
  }
}
