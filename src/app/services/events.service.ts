import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';

export interface ChessEvent {
  title: string;
  date: Date;
  location: string;
  description: string;
  type: 'torneo' | 'lezione' | 'incontro' | 'simultanea';
}

@Injectable({
  providedIn: 'root'
})
export class EventsService {

  private readonly baseUrl = 'https://docs.google.com/spreadsheets/d/e/2PACX-1vTJ0W0ZlpGkX_tlX2SuMV_59GNOV4PvRAggcEsEgVAvkzFMhP9MbhWI46YlgAUqj6t6tB6KB06xxH-N/pub?gid=0&single=true&output=csv';

  constructor(private http: HttpClient) {}

  getEvents(): Observable<ChessEvent[]> {
    const url = `${this.baseUrl}&_t=${Date.now()}`;
    return this.http.get(url, { responseType: 'text' }).pipe(
      map(csv => this.parseCsv(csv))
    );
  }

  private parseCsv(csv: string): ChessEvent[] {
    const lines = csv.split('\n').filter(line => line.trim().length > 0);
    if (lines.length <= 1) return [];

    // Salta la riga di intestazione
    return lines.slice(1).map(line => {
      const cols = this.parseCsvLine(line);
      return {
        title: cols[0] || '',
        date: this.parseDate(cols[1] || ''),
        location: cols[2] || '',
        description: cols[3] || '',
        type: (cols[4] || 'incontro') as ChessEvent['type']
      };
    }).filter(e => e.title && !isNaN(e.date.getTime()));
  }

  private parseDate(value: string): Date {
    // Supporta formato dd/MM/yyyy (es. 13/5/2026) e yyyy-MM-dd
    const parts = value.split('/');
    if (parts.length === 3) {
      const day = parseInt(parts[0], 10);
      const month = parseInt(parts[1], 10) - 1;
      const year = parseInt(parts[2], 10);
      return new Date(year, month, day);
    }
    return new Date(value);
  }

  private parseCsvLine(line: string): string[] {
    const result: string[] = [];
    let current = '';
    let inQuotes = false;

    for (let i = 0; i < line.length; i++) {
      const char = line[i];
      if (char === '"') {
        if (inQuotes && line[i + 1] === '"') {
          current += '"';
          i++;
        } else {
          inQuotes = !inQuotes;
        }
      } else if (char === ',' && !inQuotes) {
        result.push(current.trim());
        current = '';
      } else {
        current += char;
      }
    }
    result.push(current.trim());
    return result;
  }
}
