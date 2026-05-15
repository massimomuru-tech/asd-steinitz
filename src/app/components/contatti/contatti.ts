import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-contatti',
  imports: [FormsModule],
  templateUrl: './contatti.html',
  styleUrl: './contatti.scss'
})
export class Contatti {
  form = {
    nome: '',
    email: '',
    oggetto: '',
    messaggio: ''
  };

  submitted = false;

  onSubmit() {
    this.submitted = true;
  }
}
