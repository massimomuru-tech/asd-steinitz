import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-iscrizioni',
  imports: [FormsModule],
  templateUrl: './iscrizioni.html',
  styleUrl: './iscrizioni.scss'
})
export class Iscrizioni {
  form = {
    nome: '',
    cognome: '',
    email: '',
    telefono: '',
    dataNascita: '',
    codiceFiscale: '',
    livello: '',
    eloFide: '',
    messaggio: ''
  };

  submitted = false;

  piani = [
    {
      nome: 'Socio Ordinario',
      prezzo: '80€/anno',
      features: [
        'Accesso alla sede negli orari di apertura',
        'Partecipazione ai tornei sociali',
        'Uso della biblioteca',
        'Assicurazione sportiva inclusa'
      ]
    },
    {
      nome: 'Socio Agonista',
      prezzo: '150€/anno',
      features: [
        'Tutti i benefici del Socio Ordinario',
        'Tesseramento FSI incluso',
        'Partecipazione ai tornei FIDE',
        'Partecipazione al campionato a squadre',
        'Accesso alle sessioni di analisi'
      ],
      popular: true
    },
    {
      nome: 'Socio Giovane (U18)',
      prezzo: '50€/anno',
      features: [
        'Accesso alla sede',
        'Corso per giovani incluso',
        'Partecipazione ai tornei giovanili',
        'Assicurazione sportiva inclusa'
      ]
    }
  ];

  onSubmit() {
    this.submitted = true;
  }
}
