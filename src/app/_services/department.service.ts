import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { environment } from '../../environments/environment';
import { GeneralResponse } from '../_models/general-response';
import { DepartmentReadDto } from '../_models/department-read-dto';
import { DepartmentAddDto } from '../_models/department-add-dto';
import { DepartmentUpdateDto } from '../_models/department-update-dto';


@Injectable({
  providedIn: 'root'
})
export class DepartmentService {

  private apiUrl = `${environment.apiUrl}/Departments`;

  constructor(private http: HttpClient) {}

  getAll(): Observable<GeneralResponse<DepartmentReadDto[]>> {
    return this.http.get<GeneralResponse<DepartmentReadDto[]>>(this.apiUrl);
  }

  getById(id: number): Observable<GeneralResponse<DepartmentReadDto>> {
    return this.http.get<GeneralResponse<DepartmentReadDto>>(
      `${this.apiUrl}/${id}`
    );
  }

  add(dto: DepartmentAddDto) {
    return this.http.post(
      `${this.apiUrl}/AddDepartment`,
      dto
    );
  }

  update(dto: any) {
  return this.http.put(
    `${this.apiUrl}/UpdateDepartment`,
    dto
  );
}

  delete(id: number) {
    return this.http.delete(
      `${this.apiUrl}/${id}`
    );
  }
}