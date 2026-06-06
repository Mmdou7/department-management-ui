import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { DepartmentReadDto } from '../../_models/department-read-dto';
import { DepartmentService } from '../../_services/department.service';
import { ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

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
    private departmentService: DepartmentService
  ) {}

  ngOnInit(): void {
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

}
