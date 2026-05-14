import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';

export interface Work {
  title: string;
  year: number;
  technique: string;
  dimensions: string;
  category: string;
  image: string;
}

@Injectable({ providedIn: 'root' })
export class WorksService {
  // Sostituisci con il tuo URL di Google Sheets pubblicato come CSV:
  // File → Condividi → Pubblica sul web → Formato CSV
  // Le colonne del foglio devono essere: title, year, technique, dimensions, category, image
  // Per le immagini, inserisci l'ID del file Google Drive nella colonna "image"
  private csvUrl = 'https://docs.google.com/spreadsheets/d/e/2PACX-1vRtZfkSz-iVRPyL88PSUW7WWKO3NDsxdVgchD0E6KH1eBQxAHJDQlnGOf5HQ3K3jK68gKadOUQqI45U/pub?output=csv';

  constructor(private http: HttpClient) {}

  getWorks(): Observable<Work[]> {
    return this.http.get(this.csvUrl, { responseType: 'text' }).pipe(
      map(csv => this.parseCsv(csv))
    );
  }

  private parseCsv(csv: string): Work[] {
    const lines = csv.split('\n').filter(line => line.trim() !== '');
    if (lines.length < 2) return [];

    const headers = this.parseCsvLine(lines[0]).map(h => h.trim().toLowerCase());

    return lines.slice(1).map(line => {
      const values = this.parseCsvLine(line);
      const row: Record<string, string> = {};
      headers.forEach((header, i) => {
        row[header] = (values[i] ?? '').trim();
      });

      const imageId = (row['image'] ?? '').trim();
      return {
        title: row['title'] ?? '',
        year: parseInt(row['year'], 10) || 0,
        technique: row['technique'] ?? '',
        dimensions: row['dimensions'] ?? '',
        category: row['category'] ?? '',
        image: imageId ? `https://drive.google.com/thumbnail?id=${imageId}&sz=w1000` : ''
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
