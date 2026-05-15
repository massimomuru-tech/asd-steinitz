import { Component } from '@angular/core';

@Component({
  selector: 'app-tornei',
  templateUrl: './tornei.html',
  styleUrl: './tornei.scss'
})
export class Tornei {
  torneiAttivi = [
    {
      nome: 'Open Estivo ASD Steinitz 2026',
      date: '10-12 Luglio 2026',
      turni: 7,
      cadenza: '90 min + 30 sec/mossa',
      tipo: 'FIDE Rated',
      stato: 'Iscrizioni aperte',
      posti: 48,
      iscritti: 23
    },
    {
      nome: 'Torneo Lampo Mensile — Giugno',
      date: '28 Giugno 2026',
      turni: 9,
      cadenza: '3 min + 2 sec',
      tipo: 'Sociale',
      stato: 'Iscrizioni aperte',
      posti: 32,
      iscritti: 18
    }
  ];

  torneiPassati = [
    {
      nome: 'Torneo Sociale di Primavera 2026',
      date: '24 Maggio 2026',
      vincitore: 'FM Marco Rossi',
      partecipanti: 28
    },
    {
      nome: 'Campionato Regionale a Squadre',
      date: 'Gennaio-Aprile 2026',
      vincitore: 'ASD Steinitz Roma (3° posto)',
      partecipanti: 12
    },
    {
      nome: 'Open Invernale 2026',
      date: '10-12 Gennaio 2026',
      vincitore: 'IM Luigi Bianchi',
      partecipanti: 42
    },
    {
      nome: 'Torneo di Capodanno Blitz',
      date: '2 Gennaio 2026',
      vincitore: 'Paolo Neri',
      partecipanti: 24
    }
  ];
}
