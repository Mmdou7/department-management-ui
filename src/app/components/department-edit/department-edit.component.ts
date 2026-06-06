import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { DepartmentService } from '../../_services/department.service';

@Component({
  selector: 'app-department-edit',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    RouterLink
  ],
  templateUrl: './department-edit.component.html'
})
export class DepartmentEditComponent implements OnInit {

  form: FormGroup;
  departmentId = 0;

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private departmentService: DepartmentService
  ) {

    this.form = this.fb.group({
      id: [0],
      departmentName: ['', Validators.required],
      departmentCode: ['', Validators.required],
      departmentDescription: ['']
    });
  }

  ngOnInit(): void {

    this.departmentId = Number(
      this.route.snapshot.paramMap.get('id')
    );

    this.loadDepartment();
  }

  loadDepartment(): void {

    this.departmentService.getById(this.departmentId)
      .subscribe({
        next: response => {

          const dept = response.data;

          this.form.patchValue({
            id: dept.id,
            departmentName: dept.departmentName,
            departmentCode: dept.departmentCode,
            departmentDescription: dept.departmentDescription
          });
        },
        error: err => {
          console.error(err);
        }
      });
  }

  submit(): void {

    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.departmentService.update(this.form.value)
      .subscribe({
        next: () => {

          alert('Department updated successfully');

          this.router.navigate(['/departments']);
        },
        error: (err) => {

          if (err.status === 409) {
            alert(err.error.message);
          }
        }
      });
  }
}