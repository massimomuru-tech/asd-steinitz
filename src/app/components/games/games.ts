import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { LichessService, LichessGame } from '../../services/lichess.service';

@Component({
  selector: 'app-games',
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './games.html',
  styleUrl: './games.scss'
})
export class Games implements OnInit {
  games = signal<LichessGame[]>([]);
  loading = signal(false);
  error = signal('');
  username = signal('');
  searchedUser = signal('');

  constructor(private lichessService: LichessService) {}

  ngOnInit(): void {}

  searchGames(): void {
    const user = this.username().trim();
    if (!user) return;

    this.loading.set(true);
    this.error.set('');
    this.games.set([]);
    this.searchedUser.set(user);

    this.lichessService.getUserGames(user, 30).subscribe({
      next: (games) => {
        this.games.set(games);
        this.loading.set(false);
      },
      error: (err) => {
        this.error.set(
          err.status === 404
            ? `Utente "${user}" non trovato su Lichess.`
            : 'Errore nel caricamento delle partite. Riprova più tardi.'
        );
        this.loading.set(false);
      }
    });
  }

  formatDate(timestamp: number): string {
    return new Date(timestamp).toLocaleDateString('it-IT', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  }

  getResultLabel(game: LichessGame): string {
    if (game.status === 'draw') return '½-½';
    if (game.winner === 'white') return '1-0';
    if (game.winner === 'black') return '0-1';
    return game.status;
  }

  getResultClass(game: LichessGame): string {
    if (game.status === 'draw') return 'draw';
    return game.winner || '';
  }

  getSpeedIcon(speed: string): string {
    switch (speed) {
      case 'ultraBullet': return '⚡';
      case 'bullet': return '🔫';
      case 'blitz': return '⚡';
      case 'rapid': return '🕐';
      case 'classical': return '♔';
      case 'correspondence': return '✉️';
      default: return '♟';
    }
  }
}
