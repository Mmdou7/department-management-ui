import { Routes } from '@angular/router';
import { DepartmentListComponent } from './components/department-list/department-list.component';
import { DepartmentAddComponent } from './components/department-add/department-add.component';
import { DepartmentDetailsComponent } from './components/department-details/department-details.component';
import { DepartmentEditComponent } from './components/department-edit/department-edit.component';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'departments',
    pathMatch: 'full'
  },

  {
    path: 'departments',
    component: DepartmentListComponent
  },

  {
    path: 'departments/add',
    component: DepartmentAddComponent
  },

  {
    path: 'departments/:id',
    component: DepartmentDetailsComponent
  },

  {
    path: 'departments/edit/:id',
    component: DepartmentEditComponent
  }
];
