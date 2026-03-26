import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormGroup, FormControl, Validators } from '@angular/forms';

@Component({
  selector: 'app-input-example',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <div class="input-example">
      <h1>Email Input Example</h1>

      <form [formGroup]="form" (ngSubmit)="onSubmit()" novalidate>
        <label for="email">Email</label>
        <input id="email" type="email" formControlName="email" class="text-input__field" placeholder="you@example.com" />

        <div class="validation">
          <small class="error" *ngIf="emailControl.hasError('required') && emailControl.touched">Email is required.</small>
          <small class="error" *ngIf="emailControl.hasError('email') && emailControl.touched">Please enter a valid email address.</small>
        </div>

        <button type="submit" [disabled]="form.invalid">Submit</button>
      </form>

      <div *ngIf="submitted">
        <h2>Submitted</h2>
        <p>Value: {{ form.value.email }}</p>
      </div>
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
export class InputExampleComponent {
  form: FormGroup;
  submitted = false;

  constructor() {
    this.form = new FormGroup({
      email: new FormControl('', [Validators.required, Validators.email]),
    });
  }

  get emailControl() {
    return this.form.get('email') as FormControl;
  }

  onSubmit() {
    this.submitted = true;
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    // form is valid — value available at this.form.value.email
  }
}
