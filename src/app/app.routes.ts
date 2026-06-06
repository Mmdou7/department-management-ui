import { Routes } from '@angular/router';
import { DepartmentListComponent } from './components/department-list/department-list.component';
import { DepartmentAddComponent } from './components/department-add/department-add.component';
import { DepartmentDetailsComponent } from './components/department-details/department-details.component';
import { DepartmentEditComponent } from './components/department-edit/department-edit.component';
import { LoginComponent } from './components/login/login.component';

export const routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' as const},

  { path: 'login', component: LoginComponent },

  { path: 'departments', component: DepartmentListComponent },

  { path: 'departments/add', component: DepartmentAddComponent },

  { path: 'departments/edit/:id', component: DepartmentEditComponent },
  { path: 'departments/:id', component: DepartmentDetailsComponent }
];
