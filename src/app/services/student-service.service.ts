import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Student } from '../models/student';

@Injectable({
  providedIn: 'root'
})
export class StudentServiceService {
  private apiUrl = "https://ec2-13-235-66-62.projects.wecreateproblems.com/proxy/3000/students";

  constructor(private http:HttpClient) { }

  addStudent(stud: Student): Observable<any> {
    return this.http.post(this.apiUrl, stud);
  }

  viewStudents(): Observable<any> {
    return this.http.get(this.apiUrl);
  }
}
