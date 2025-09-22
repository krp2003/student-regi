import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { StudentServiceService } from 'src/app/services/student-service.service';

@Component({
  selector: 'app-student-form',
  templateUrl: './student-form.component.html',
  styleUrls: ['./student-form.component.css']
})
export class StudentFormComponent implements OnInit {
  fg!:FormGroup;
  success:boolean = false;

  successMessage = '';

  constructor(private fb:FormBuilder, private ss: StudentServiceService) {

  }
  ngOnInit(): void {
    this.fg = this.fb.group({
      name: ['', [Validators.required]],
      department: ['', [Validators.required]],
      course: ['', [Validators.required]],
      email: ['', [Validators.required, Validators.pattern('^[a-zA-Z0-9.-_]+@[a-zA-Z0-9.-_]+\.[a-zA-Z]{2,}$')]],
      phone: ['', [Validators.required, Validators.pattern('^\\+?(\\d{1,3})?[-.\\s]?\\d{10}$')]],
      location: ['', [Validators.required]]
    })
  }

  onSubmit() {
    if(this.fg.valid) {
      this.ss.addStudent(this.fg.value).subscribe((data) => {
        console.log('Success');
        this.success=true;
        this.successMessage = "Student added successfully";
        this.fg.reset();
        setTimeout(()=> {
          this.successMessage = '';
          this.success = false;
        }, 3000)
      })
    }
  }
}