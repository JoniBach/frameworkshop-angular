import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormGroup, FormControl, Validators } from '@angular/forms';
import { HttpClient, HttpClientModule } from '@angular/common/http';

interface RegisteredUser {
  id: string;
  email: string;
  createdAt: string;
}

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, HttpClientModule],
  template: `
    <div class="input-example">
      <h1>Register</h1>

      <p>Create a user by sending an email and password to the Deno backend. The backend hashes the password before storing it in Deno KV.</p>

      <p *ngIf="error" class="error">Registration failed: {{ error }}</p>

      <div *ngIf="registeredUser" style="margin: 1rem 0;">
        <h2>Registered user</h2>
        <p><strong>Email:</strong> {{ registeredUser.email }}</p>
        <p><small>Created at {{ registeredUser.createdAt | date:'shortTime' }}</small></p>
      </div>

      <form [formGroup]="form" (ngSubmit)="onSubmit()" novalidate>
        <label for="email">Email</label>
        <input id="email" type="email" formControlName="email" class="text-input__field" placeholder="you@example.com" />
        <div class="validation">
          <small class="error" *ngIf="emailControl.hasError('required') && emailControl.touched">Email is required.</small>
          <small class="error" *ngIf="emailControl.hasError('email') && emailControl.touched">Please enter a valid email address.</small>
        </div>

        <label for="password">Password</label>
        <input id="password" type="password" formControlName="password" class="text-input__field" placeholder="At least 9 characters" />
        <div class="validation">
          <small class="error" *ngIf="passwordControl.hasError('required') && passwordControl.touched">Password is required.</small>
          <small class="error" *ngIf="passwordControl.hasError('minlength') && passwordControl.touched">Password must be at least 9 characters.</small>
        </div>

        <label for="confirmPassword">Confirm password</label>
        <input id="confirmPassword" type="password" formControlName="confirmPassword" class="text-input__field" placeholder="Repeat password" />
        <div class="validation">
          <small class="error" *ngIf="confirmPasswordControl.hasError('required') && confirmPasswordControl.touched">Please confirm your password.</small>
          <small class="error" *ngIf="form.hasError('passwordMismatch') && confirmPasswordControl.touched">Passwords must match.</small>
        </div>

        <button type="submit" [disabled]="form.invalid || isSubmitting">Register</button>
      </form>
    </div>
  `,
  styles: [
    `
    .input-example { max-width: 480px; margin: 2rem auto; }
    label { display:block; margin-bottom:0.25rem; font-weight:600 }
    .text-input__field { width:100%; padding:0.5rem 0.75rem; border:1px solid #ccc; border-radius:6px }
    .validation { min-height:1.25rem; }
    .error { color:#c53030 }
    button { margin-top:0.75rem; padding:0.5rem 0.75rem; border-radius:6px }
    `,
  ],
})
export class RegisterComponent {
  form: FormGroup;
  registeredUser: RegisteredUser | null = null;
  error: string | null = null;
  isSubmitting = false;

  constructor(private http: HttpClient) {
    this.form = new FormGroup({
      email: new FormControl('', [Validators.required, Validators.email]),
      password: new FormControl('', [Validators.required, Validators.minLength(9)]),
      confirmPassword: new FormControl('', [Validators.required]),
    }, () => {
      const password = this.form?.get('password')?.value;
      const confirmPassword = this.form?.get('confirmPassword')?.value;
      return password && confirmPassword && password !== confirmPassword ? { passwordMismatch: true } : null;
    });
  }

  get emailControl() {
    return this.form.get('email') as FormControl;
  }

  get passwordControl() {
    return this.form.get('password') as FormControl;
  }

  get confirmPasswordControl() {
    return this.form.get('confirmPassword') as FormControl;
  }

  onSubmit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.isSubmitting = true;
    const email = this.form.value.email;
    const password = this.form.value.password;

    this.http.post<{ status: string; user: RegisteredUser }>('http://localhost:3000/auth/register', { email, password }).subscribe({
      next: (result) => {
        this.registeredUser = result.user;
        this.error = null;
        this.form.patchValue({ email, password: '', confirmPassword: '' });
        this.form.markAsPristine();
        this.form.markAsUntouched();
        this.isSubmitting = false;
      },
      error: (err) => {
        console.error('Error registering user', err);
        this.registeredUser = null;
        this.error = err.error?.error || err.message;
        this.form.patchValue({ password: '', confirmPassword: '' });
        this.isSubmitting = false;
      },
    });
  }
}
