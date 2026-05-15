import { Component } from '@angular/core';

@Component({
  selector: 'app-eventi',
  templateUrl: './eventi.html',
  styleUrl: './eventi.scss'
})
export class Eventi {
  eventi = [
    {
      data: '24 Maggio 2026',
      titolo: 'Torneo Sociale di Primavera',
      descrizione: 'Torneo a 5 turni, cadenza 30+0. Aperto a tutti i soci.',
      luogo: 'Sede ASD Steinitz',
      tipo: 'torneo'
    },
    {
      data: '28 Maggio 2026',
      titolo: 'Simultanea del Maestro',
      descrizione: 'Il FM Marco Rossi gioca in simultanea contro 20 avversari.',
      luogo: 'Sede ASD Steinitz',
      tipo: 'evento'
    },
    {
      data: '5 Giugno 2026',
      titolo: 'Conferenza: La Siciliana Najdorf',
      descrizione: 'Serata di approfondimento sulla variante Najdorf della Difesa Siciliana.',
      luogo: 'Sede ASD Steinitz',
      tipo: 'conferenza'
    },
    {
      data: '14 Giugno 2026',
      titolo: 'Torneo Lampo Estivo',
      descrizione: 'Torneo blitz 3+2, 9 turni. Premi per le prime 3 posizioni.',
      luogo: 'Sede ASD Steinitz',
      tipo: 'torneo'
    },
    {
      data: '21 Giugno 2026',
      titolo: 'Scacchi nel Parco',
      descrizione: 'Evento all\'aperto con scacchiere giganti. Aperto al pubblico.',
      luogo: 'Villa Borghese, Roma',
      tipo: 'evento'
    },
    {
      data: '10 Luglio 2026',
      titolo: 'Open Estivo ASD Steinitz',
      descrizione: 'Torneo open FIDE rated, 7 turni, cadenza 90+30.',
      luogo: 'Sede ASD Steinitz',
      tipo: 'torneo'
    }
  ];

  getTipoClass(tipo: string): string {
    return 'badge-' + tipo;
  }

  getTipoLabel(tipo: string): string {
    const labels: Record<string, string> = {
      torneo: 'Torneo',
      evento: 'Evento',
      conferenza: 'Conferenza'
    };
    return labels[tipo] || tipo;
  }
}
