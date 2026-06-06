import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { DepartmentReadDto } from '../../_models/department-read-dto';
import { DepartmentService } from '../../_services/department.service';
import { ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { KeycloakService } from '../../_services/auth/keycloak.service';

@Component({
  selector: 'app-department-list',
  imports: [
    CommonModule,
    RouterLink,
    ReactiveFormsModule
  ],
  templateUrl: './department-list.component.html',
  styleUrl: './department-list.component.css'
})
export class DepartmentListComponent {
  departments: DepartmentReadDto[] = [];

  constructor(
    private departmentService: DepartmentService,
    private router: Router,
    private keycloakService : KeycloakService
  ) {}

  ngOnInit(): void {
  const isLoggedIn = localStorage.getItem('kc_logged_in');

  if (!isLoggedIn) {
    this.router.navigate(['/login']);
    return;
  }

  this.loadDepartments();
}

  loadDepartments() {
    this.departmentService.getAll().subscribe({
      next: response => {
        this.departments = response.data;
      }
    });
  }

  delete(id: number) {
    if (!confirm('Delete Department?')) {
      return;
    }

    this.departmentService.delete(id).subscribe(() => {
      this.loadDepartments();
    });
  }

  onLogout() {
    this.keycloakService.logout();
  }

}
