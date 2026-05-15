import { Component, OnInit } from '@angular/core';
import { DatePipe } from '@angular/common';
import { EventsService, ChessEvent } from '../../services/events.service';

@Component({
  selector: 'app-events',
  imports: [DatePipe],
  templateUrl: './events.html',
  styleUrl: './events.scss'
})
export class Events implements OnInit {
  events: ChessEvent[] = [];
  loading = true;
  error = false;

  constructor(private eventsService: EventsService) {}

  ngOnInit(): void {
    this.eventsService.getEvents().subscribe({
      next: (events) => {
        this.events = events.sort((a, b) => a.date.getTime() - b.date.getTime());
        this.loading = false;
      },
      error: () => {
        this.error = true;
        this.loading = false;
      }
    });
  }

  getTypeIcon(type: string): string {
    switch (type) {
      case 'torneo': return '🏆';
      case 'lezione': return '📚';
      case 'incontro': return '♟️';
      case 'simultanea': return '♔';
      default: return '📅';
    }
  }

  getTypeLabel(type: string): string {
    switch (type) {
      case 'torneo': return 'Torneo';
      case 'lezione': return 'Lezione';
      case 'incontro': return 'Incontro';
      case 'simultanea': return 'Simultanea';
      default: return 'Evento';
    }
  }
}
