import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ChangeDetectorRef } from '@angular/core';
import { ItemsService } from '../items';

@Component({
  selector: 'app-items-list',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './items-list.html',
  styleUrls: ['./items-list.css'],
})
export class ItemsListComponent {

  private cdr = inject(ChangeDetectorRef);
  private service = inject(ItemsService);

  items: any[] = [];
  page = 1;
  limit = 5;
  total = 0;

  private initialized = false;

  constructor() {
    // não roda loadItems() imediatamente se já inicializado (defesa dupla)
    this.safeLoad();
  }

  private safeLoad() {
    if (this.initialized) {
      console.log('loadItems já inicializado — pulando');
      return;
    }
    this.initialized = true;
    console.log('safeLoad -> chamando loadItems()');
    this.loadItems();
  }

  loadItems() {
    console.log('loadItems() -> requisitando página', this.page, 'limit', this.limit);
    this.service.getItems(this.page, this.limit).subscribe({
      next: (res) => {
        console.log('RESPONSE INICIAL (FRONT):', res);
        this.items = Array.isArray(res?.data) ? res.data : [];
        this.total = res?.total ?? 0;

        // FORÇAR update do template imediatamente
        try {
          this.cdr.detectChanges();
          console.log('ChangeDetectorRef.detectChanges() chamado');
        } catch (err) {
          console.warn('detectChanges falhou:', err);
        }

        // DEBUG adicional: agendar uma verificação leve
        setTimeout(() => {
          console.log('after timeout, items length =', this.items.length);
        }, 50);
      },
      error: (err) => {
        console.error('ERRO FRONT:', err);
      }
    });
  }

  nextPage() {
    this.page++;
    this.loadItems();
  }

  prevPage() {
    if (this.page > 1) {
      this.page--;
      this.loadItems();
    }
  }

  delete(id: number) {
    this.service.deleteItem(id).subscribe(() => this.loadItems());
  }

  trackById(index: number, item: any) {
    return item.id;
  }
}
