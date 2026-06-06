import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { DepartmentService } from '../../_services/department.service';


@Component({
  selector: 'app-department-add',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    RouterLink
  ],
  templateUrl: './department-add.component.html'
})
export class DepartmentAddComponent {

  form: FormGroup;

  constructor(
    private fb: FormBuilder,
    private departmentService: DepartmentService,
    private router: Router
  ) {

    this.form = this.fb.group({
      departmentName: ['', Validators.required],
      departmentCode: ['', Validators.required],
      departmentDescription: ['']
    });
  }

  submit(): void {

    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.departmentService.add(this.form.value)
      .subscribe({
        next: () => {
          alert('Department added successfully');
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