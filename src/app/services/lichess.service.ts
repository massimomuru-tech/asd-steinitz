import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';

export interface LichessGame {
  id: string;
  rated: boolean;
  variant: string;
  speed: string;
  perf: string;
  createdAt: number;
  lastMoveAt: number;
  status: string;
  players: {
    white: { user?: { name: string; id: string }; rating?: number };
    black: { user?: { name: string; id: string }; rating?: number };
  };
  winner?: string;
  moves?: string;
  opening?: { eco: string; name: string; ply: number };
  clock?: { initial: number; increment: number; totalTime: number };
}

export interface StudyChapter {
  event: string;
  white: string;
  black: string;
  result: string;
  date: string;
  eco: string;
  opening: string;
  studyName: string;
  chapterName: string;
  chapterUrl: string;
  moves: string;
}

@Injectable({
  providedIn: 'root'
})
export class LichessService {
  private readonly apiUrl = 'https://lichess.org/api';

  constructor(private http: HttpClient) {}

  getTeamMembers(teamId: string): Observable<string[]> {
    return this.http.get(`${this.apiUrl}/team/${teamId}/users`, {
      headers: { Accept: 'application/x-ndjson' },
      responseType: 'text'
    }).pipe(
      map(response => {
        return response.trim().split('\n')
          .filter(line => line.length > 0)
          .map(line => JSON.parse(line))
          .map(user => user.username);
      })
    );
  }

  getUserGames(username: string, max: number = 20): Observable<LichessGame[]> {
    return this.http.get(
      `${this.apiUrl}/games/user/${username}?max=${max}&opening=true&pgnInJson=true&moves=true`,
      {
        headers: { Accept: 'application/x-ndjson' },
        responseType: 'text'
      }
    ).pipe(
      map(response => {
        return response.trim().split('\n')
          .filter(line => line.length > 0)
          .map(line => JSON.parse(line));
      })
    );
  }

  getGameById(gameId: string): Observable<LichessGame> {
    return this.http.get<LichessGame>(
      `${this.apiUrl}/game/${gameId}?moves=true&opening=true&pgnInJson=true`,
      { headers: { Accept: 'application/json' } }
    );
  }

  getGamePgn(gameId: string): Observable<string> {
    return this.http.get(
      `https://lichess.org/game/export/${gameId}`,
      { headers: { Accept: 'application/x-chess-pgn' }, responseType: 'text' }
    );
  }

  getStudyChapters(studyId: string): Observable<StudyChapter[]> {
    return this.http.get(
      `${this.apiUrl}/study/${studyId}.pgn`,
      { headers: { Accept: 'application/x-chess-pgn' }, responseType: 'text' }
    ).pipe(
      map(pgn => this.parsePgn(pgn))
    );
  }

  private parsePgn(pgn: string): StudyChapter[] {
    const games = pgn.trim().split(/\n\n(?=\[Event)/);
    return games.filter(g => g.trim().length > 0).map(game => {
      const getTag = (tag: string): string => {
        const match = game.match(new RegExp(`\\[${tag}\\s+"([^"]*)"\\]`));
        return match ? match[1] : '';
      };
      const movesMatch = game.match(/\]\s*\n\n([\s\S]*?)$/);
      const movesRaw = movesMatch ? movesMatch[1].trim() : '';
      const moves = movesRaw.replace(/\{[^}]*\}/g, '').replace(/\s+/g, ' ').replace(/\s*\*\s*$/, '').replace(/\s*1-0\s*$/, '').replace(/\s*0-1\s*$/, '').replace(/\s*1\/2-1\/2\s*$/, '').trim();
      return {
        event: getTag('Event'),
        white: getTag('White') || '?',
        black: getTag('Black') || '?',
        result: getTag('Result'),
        date: getTag('Date') || getTag('UTCDate'),
        eco: getTag('ECO'),
        opening: getTag('Opening'),
        studyName: getTag('StudyName'),
        chapterName: getTag('ChapterName'),
        chapterUrl: getTag('ChapterURL'),
        moves
      };
    });
  }
}
