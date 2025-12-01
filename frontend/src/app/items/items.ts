import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ItemsService {

  private api = 'http://localhost:3000/items';
  
  constructor(private http: HttpClient) {}

  getItems(page = 1, limit = 10): Observable<any> {
    console.log("COMPONENTE ITEMS PADRÃO CARREGADO");
    return this.http.get(`${this.api}?page=${page}&limit=${limit}`);
  }

  getItem(id: number): Observable<any> {
    console.log("COMPONENTE ITEMS PADRÃO CARREGADO");
    return this.http.get(`${this.api}/${id}`);
  }

  createItem(data: any): Observable<any> {
    return this.http.post(this.api, data);
  }

  updateItem(id: number, data: any): Observable<any> {
    return this.http.put(`${this.api}/${id}`, data);
  }

  deleteItem(id: number): Observable<any> {
    return this.http.delete(`${this.api}/${id}`);
  }
}
