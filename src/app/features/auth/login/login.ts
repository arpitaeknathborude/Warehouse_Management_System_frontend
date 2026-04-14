import { Component, ChangeDetectionStrategy, inject, signal } from '@angular/core';

import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';

import { Router } from '@angular/router';

import { AuthService } from '../../../core/services/auth.service';

@Component({

  selector: 'app-login',

  imports: [ReactiveFormsModule],

  templateUrl: './login.html',

  styleUrl: './login.css',

  changeDetection: ChangeDetectionStrategy.OnPush

})

export class LoginComponent {

  private fb = inject(FormBuilder);
  private authService = inject(AuthService);
  private router = inject(Router);

  loading = signal(false);

  showPassword = signal(false);

  form = this.fb.nonNullable.group({

    email: ['', [Validators.required, Validators.email]],

    password: ['', Validators.required]

  });

  togglePassword() {

    this.showPassword.update(v => !v);

  }

  onSubmit() {

    if (this.form.invalid) return;

    this.loading.set(true);

    this.authService.login(this.form.getRawValue())

      .subscribe({

       next: (res) => {
      console.log("before=" + res.token);
      console.log(res.role);
      this.authService.saveAuth(res); // ✅ IMPORTANT


  this.router.navigateByUrl('/dashboard');
  // this.router.navigate(['main-layout/dashboard']);

},

        error: () => {

          this.loading.set(false);

          alert('Invalid credentials');

        }

      });

  }

}
 