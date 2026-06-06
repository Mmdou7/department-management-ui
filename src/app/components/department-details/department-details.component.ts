import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { DepartmentReadDto } from '../../_models/department-read-dto';
import { DepartmentService } from '../../_services/department.service';


@Component({
  selector: 'app-department-details',
  standalone: true,
  imports: [CommonModule,
    RouterLink
  ],
  templateUrl: './department-details.component.html'
})
export class DepartmentDetailsComponent implements OnInit {

  department?: DepartmentReadDto;

  constructor(
    private route: ActivatedRoute,
    private departmentService: DepartmentService
  ) {}

  ngOnInit(): void {

    const id = Number(this.route.snapshot.paramMap.get('id'));

    this.departmentService.getById(id)
      .subscribe(res => {
        this.department = res.data;
      });
  }
}