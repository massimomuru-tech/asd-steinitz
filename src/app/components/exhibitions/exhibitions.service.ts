import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';

export interface Exhibition {
  title: string;
  venue: string;
  city: string;
  year: number;
  type: 'personale' | 'collettiva';
  description: string;
}

@Injectable({ providedIn: 'root' })
export class ExhibitionsService {
  // Sostituisci con il tuo URL di Google Sheets pubblicato come CSV:
  // File → Condividi → Pubblica sul web → Formato CSV
  private csvUrl = 'https://docs.google.com/spreadsheets/d/e/2PACX-1vS7_2edF2jebdmW2V8m2WGP2MM0XsH_uQpyUTkYf798PPwTMTZeDW_wOW9OYm1e2lUcQKvO3UEod9Vw/pub?output=csv';

  constructor(private http: HttpClient) {}

  getExhibitions(): Observable<Exhibition[]> {
    return this.http.get(this.csvUrl, { responseType: 'text' }).pipe(
      map(csv => this.parseCsv(csv))
    );
  }

  private parseCsv(csv: string): Exhibition[] {
    const lines = csv.split('\n').filter(line => line.trim() !== '');
    if (lines.length < 2) return [];

    const headers = this.parseCsvLine(lines[0]).map(h => h.trim().toLowerCase());

    return lines.slice(1).map(line => {
      const values = this.parseCsvLine(line);
      const row: Record<string, string> = {};
      headers.forEach((header, i) => {
        row[header] = (values[i] ?? '').trim();
      });

      return {
        title: row['title'] ?? '',
        venue: row['venue'] ?? '',
        city: row['city'] ?? '',
        year: parseInt(row['year'], 10) || 0,
        type: (row['type'] === 'personale' ? 'personale' : 'collettiva') as Exhibition['type'],
        description: row['description'] ?? '',
      };
    });
  }

  private parseCsvLine(line: string): string[] {
    const result: string[] = [];
    let current = '';
    let inQuotes = false;

    for (let i = 0; i < line.length; i++) {
      const char = line[i];
      if (inQuotes) {
        if (char === '"' && line[i + 1] === '"') {
          current += '"';
          i++;
        } else if (char === '"') {
          inQuotes = false;
        } else {
          current += char;
        }
      } else {
        if (char === '"') {
          inQuotes = true;
        } else if (char === ',') {
          result.push(current);
          current = '';
        } else {
          current += char;
        }
      }
    }
    result.push(current);
    return result;
  }
}
