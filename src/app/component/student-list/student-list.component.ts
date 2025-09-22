import { Component, OnInit } from '@angular/core';
import { map, Observable, of } from 'rxjs';
import { Student } from 'src/app/models/student';
import { StudentServiceService } from 'src/app/services/student-service.service';

@Component({
  selector: 'app-student-list',
  templateUrl: './student-list.component.html',
  styleUrls: ['./student-list.component.css']
})
export class StudentListComponent implements OnInit {
  students: Student[] = [];
  searchTerm: string = '';
  constructor(private ss: StudentServiceService) {

  }

  ngOnInit(): void {
    this.getData();
  }

  getData() {
    this.ss.viewStudents().subscribe(data => {
      this.students = data;
    });
  }
}
