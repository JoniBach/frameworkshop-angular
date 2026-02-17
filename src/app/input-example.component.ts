import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TextInputComponent } from './text-input.component';

@Component({
  selector: 'app-input-example',
  standalone: true,
  imports: [CommonModule, TextInputComponent],
  template: `
    <div class="input-example">
      <h1>Input Example</h1>
      <app-text-input [(value)]="name" label="Your name" placeholder="Type a name"></app-text-input>
      <p>Current value: {{ name || '(empty)' }}</p>
    </div>
  `,
})
export class InputExampleComponent {
  name = '';
}
