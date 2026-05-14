import { Routes } from '@angular/router';
import { InputExampleComponent } from './input-example.component';
import { RegisterComponent } from './register.component';

export const routes: Routes = [
	{ path: 'input-example', component: InputExampleComponent },
	{ path: 'auth/register', component: RegisterComponent },
	{ path: '', redirectTo: '/', pathMatch: 'full' }
];
