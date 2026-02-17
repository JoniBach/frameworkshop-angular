import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-text-input',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="text-input">
      <label *ngIf="label" class="text-input__label">{{ label }}</label>
      <div class="text-input__row">
        <input
          class="text-input__field"
          [value]="value"
          (input)="onInput($event)"
          [placeholder]="placeholder"
        />
        <button
          *ngIf="showClear && value"
          type="button"
          class="text-input__clear"
          (click)="clear()"
          aria-label="Clear input"
        >
          ×
        </button>
      </div>
    </div>
  `,
})
export class TextInputComponent {
  @Input() label?: string;
  @Input() value = '';
  @Output() valueChange = new EventEmitter<string>();
  @Input() placeholder?: string;
  @Input() showClear = true;

  onInput(event: Event) {
    const v = (event.target as HTMLInputElement).value;
    this.valueChange.emit(v);
  }

  clear() {
    this.valueChange.emit('');
  }
}
