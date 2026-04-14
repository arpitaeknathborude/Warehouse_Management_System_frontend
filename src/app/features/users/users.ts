import { Component, ChangeDetectionStrategy, inject, signal } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { UserService } from './services/user.service';
import { CreateUserRequest } from '../../core/models/user.model';
import { RouterOutlet } from "@angular/router";

@Component({

  selector: 'app-users',
  imports: [ReactiveFormsModule],
  templateUrl: './users.html',
  styleUrl: './users.css',
  changeDetection: ChangeDetectionStrategy.OnPush

})

export class UsersComponent {
  private fb = inject(FormBuilder);
  private userService = inject(UserService);

  loading = signal(false);
  users = signal<any[]>([]);

  showForm = false;
  editMode = false;
  selectedUserId: number | null = null;
 
 

  form = this.fb.nonNullable.group({
    name: ['', Validators.required],
    role: ['', Validators.required],

    email: ['', [Validators.required, Validators.email]],

    phone: ['', Validators.required],

    password: ['', Validators.required]

  });

  ngOnInit() {

    this.loadUsers();

  }

  loadUsers() {

    this.userService.getUsers().subscribe(res => {
    console.log("Users Data", res);
      this.users.set(res);

    });

  }

  openCreate() {
  this.showForm = true;
  this.editMode = false;
  this.form.reset();
}
 
closeForm() {
  this.showForm = false;
}


onEdit(user: any) {
  console.log("Edit User:",user);
  this.showForm=true;
  this.editMode= true;
 
  this.selectedUserId=user.userId;
  this.form.patchValue({
    name: user.name,
    email: user.email,
    phone: user.phone,
    role: user.role,
    password: '' // optional reset
  });
}

 
 
onDelete(user: any) {
  this.userService.deleteUser(user.userId).subscribe({
    next: () => {
      alert('User deleted successfully');
      this.loadUsers();   // 🔥 reload from backend
    },
    error: (err) => {
      console.log(err);
      alert('Error deleting user');
    }
  });
}
 
 
 
 

//   onSubmit() {

//     if (this.form.invalid) return;

//     this.loading.set(true);

//     const raw = this.form.getRawValue();

//     const data: CreateUserRequest = {

//   ...raw,

//   role: raw.role as any // ✅ fix

// };
 

//     this.userService.createUser(data).subscribe({

//       next: () => {

//         alert('User created successfully');

//         this.form.reset();

//         this.loadUsers();

//         this.loading.set(false);

//       },

//       error: () => {

//         //alert('Error creating user');

//         this.loading.set(false);

//       }

//     });

// onSubmit() {

//   if (this.form.invalid) return;

//   this.loading.set(true);

//   const raw = this.form.getRawValue();

//   // ✅ correct payload

//   const data = {

//     name: raw.name,

//     email: raw.email,

//     phone: raw.phone,

//     password: raw.password,

//     role: raw.role as any

//   };

//   this.userService.createUser(data).subscribe({

//     next: (res) => {

//       console.log('SUCCESS', res);

//       alert('User created successfully');

//       this.form.reset();

//       this.loadUsers();

//       this.loading.set(false);

//     },

//     error: (err) => {

//       console.log('ERROR', err);

//       // ✅ FIX: handle fake error (backend returns empty)

//       if (err.status === 200 || err.status === 204) {

//         alert('User created successfully');

//         this.form.reset();

//         this.loadUsers();

//       } else {

//         alert('Error creating user');

//       }

//       this.loading.set(false);

//     }

//   });
onSubmit() {
  if (this.form.invalid) return;
 
  this.loading.set(true);
 
  const data = this.form.getRawValue();
 
  if (this.editMode && this.selectedUserId !== null) {
 
    this.userService.updateUser(this.selectedUserId, data).subscribe({
      next: () => {
        alert('User updated successfully');
        this.loadUsers();
        this.showForm = false;
        this.editMode = false;
        this.loading.set(false);
      },
      error: (err) => {
        console.log(err);
        alert('Error updating user');
        this.loading.set(false);
      }
    });
 
  } else {
 
    this.userService.createUser(data).subscribe({
      next: () => {
        alert('User created successfully');
        this.loadUsers();
        this.showForm = false;
        this.loading.set(false);
      },
      error: (err) => {
        console.log(err);
        alert('Error creating user');
        this.loading.set(false);
      }
    });
 
  }
}
}