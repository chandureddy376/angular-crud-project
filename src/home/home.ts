// home.ts
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  FormBuilder,
  FormGroup,
  Validators,
  ReactiveFormsModule
} from '@angular/forms';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './home.html',
  styleUrl: './home.scss'
})
export class Home {

  userForm!: FormGroup;
  userList: any[] = [];

  editMode: boolean = false;
  editIndex!: number;

  constructor(private fb: FormBuilder) {}

  ngOnInit() {
    this.userForm = this.fb.group({
      name: ['', Validators.required],
      number: ['', Validators.required],
      mail: ['', [Validators.required, Validators.email]]
    });
  }

  submit() {

    if (this.userForm.invalid) {
      this.userForm.markAllAsTouched();
      return;
    }

    const formValue = this.userForm.value;

    const duplicate = this.userList.find(
      (item, index) =>
        item.mail == formValue.mail
    );

    if (duplicate) {
      alert('Email already exists!');
      return;
    }

    if (this.editMode) {
      this.userList[this.editIndex] = formValue;
      this.editMode = false;
    } else {
      this.userList.push(formValue);
    }

    this.userForm.reset();
  }

  editUser(user: any, index: number) {
    this.userForm.patchValue(user);
    this.editMode = true;
    this.editIndex = index;
  }

  deleteUser(index: number) {
    this.userList.splice(index, 1);
  }
}