import { Routes } from '@angular/router';

import { HomeComponent } from './home/home';
import { ItemsListComponent } from './items/items-list/items-list';
import { ItemsCreateComponent } from './items/items-create/items-create';
import { ItemsEditComponent } from './items/items-edit/items-edit';

export const routes: Routes = [
    { path: '', component: HomeComponent },
    { path: 'items', component: ItemsListComponent },
    { path: 'items/create', component: ItemsCreateComponent },
    { path: 'items/edit/:id', component: ItemsEditComponent },
];
