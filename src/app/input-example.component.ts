import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormGroup, FormControl, Validators } from '@angular/forms';
import { HttpClient, HttpClientModule } from '@angular/common/http';

interface SavedEmail {
  id: string;
  timestamp: string;
  input: {
    email: string;
  };
}

@Component({
  selector: 'app-input-example',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, HttpClientModule],
  template: `
    <div class="input-example">
      <h1>Email Input Example</h1>

      <div style="margin-bottom: 16px;">
        <h2>Saved email from Deno KV</h2>
        <p *ngIf="error" class="error">Failed to load: {{ error }}</p>
        <p *ngIf="!error && !savedEmail">No saved email yet.</p>
        <div *ngIf="savedEmail">
          <p><strong>Saved email:</strong> {{ savedEmail.input.email }}</p>
          <p><small>Saved at {{ savedEmail.timestamp | date:'shortTime' }}</small></p>
        </div>
      </div>

      <form [formGroup]="form" (ngSubmit)="onSubmit()" novalidate>
        <label for="email">Email</label>
        <input id="email" type="email" formControlName="email" class="text-input__field" placeholder="you@example.com" />

        <div class="validation">
          <small class="error" *ngIf="emailControl.hasError('required') && emailControl.touched">Email is required.</small>
          <small class="error" *ngIf="emailControl.hasError('email') && emailControl.touched">Please enter a valid email address.</small>
        </div>

        <button type="submit" [disabled]="form.invalid">Submit</button>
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
export class InputExampleComponent implements OnInit {
  form: FormGroup;
  savedEmail: SavedEmail | null = null;
  error: string | null = null;

  constructor(private http: HttpClient) {
    this.form = new FormGroup({
      email: new FormControl('', [Validators.required, Validators.email]),
    });
  }

  ngOnInit() {
    this.fetchEmail();
  }

  get emailControl() {
    return this.form.get('email') as FormControl;
  }

  fetchEmail() {
    this.http.get<{ status: string; data: SavedEmail | null }>('http://localhost:3000/input-example').subscribe({
      next: (response) => {
        if (response.status === 'ok' && response.data) {
          this.savedEmail = response.data;
          this.form.patchValue({ email: response.data.input.email });
        } else {
          this.savedEmail = null;
        }
        this.error = null;
      },
      error: (err) => {
        console.error('Unable to fetch saved email', err);
        this.error = err.message;
      },
    });
  }

  onSubmit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const email = this.form.value.email;
    this.http.post<{ status: string; saved: SavedEmail }>('http://localhost:3000/input-example', { email }).subscribe({
      next: (result) => {
        alert(`Saved to Deno KV: ${JSON.stringify(result.saved)}`);
        console.log('Deno API result:', result);
        this.savedEmail = result.saved;
        this.form.patchValue({ email: result.saved.input.email });
      },
      error: (err) => {
        console.error('Error saving email to Deno KV', err);
        alert(`Failed to save email to backend: ${err.message}`);
      },
    });
  }
}
