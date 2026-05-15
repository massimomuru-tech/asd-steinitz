import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  imports: [RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.scss'
})
export class Home {
  news = [
    {
      date: '10 Maggio 2026',
      title: 'Torneo Sociale di Primavera',
      excerpt: 'Si terrà il 24 maggio il Torneo Sociale di Primavera. Iscrizioni aperte fino al 20 maggio.'
    },
    {
      date: '3 Maggio 2026',
      title: 'Corso principianti - Nuova edizione',
      excerpt: 'Riparte il corso per principianti ogni mercoledì alle 18:00. Aperto a tutte le età.'
    },
    {
      date: '25 Aprile 2026',
      title: 'Risultati Campionato a Squadre',
      excerpt: 'La squadra ASD Steinitz Roma si classifica al terzo posto nel campionato regionale a squadre.'
    }
  ];
}
