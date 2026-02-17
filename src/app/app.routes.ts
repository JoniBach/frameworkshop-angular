import { Routes } from '@angular/router';
import { InputExampleComponent } from './input-example.component';

export const routes: Routes = [
	{ path: 'input-example', component: InputExampleComponent },
	{ path: '', redirectTo: '/', pathMatch: 'full' }
];
