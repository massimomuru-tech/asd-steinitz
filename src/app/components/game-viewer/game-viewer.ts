import { Component, OnInit, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { LichessService, LichessGame } from '../../services/lichess.service';

@Component({
  selector: 'app-game-viewer',
  imports: [CommonModule, RouterLink],
  templateUrl: './game-viewer.html',
  styleUrl: './game-viewer.scss'
})
export class GameViewer implements OnInit {
  game = signal<LichessGame | null>(null);
  loading = signal(true);
  error = signal('');
  moves = signal<string[]>([]);
  currentMoveIndex = signal(-1);
  board = signal<string[][]>(this.getInitialBoard());

  currentMoveDisplay = computed(() => {
    const idx = this.currentMoveIndex();
    if (idx < 0) return 'Posizione iniziale';
    const moveNum = Math.floor(idx / 2) + 1;
    const isWhite = idx % 2 === 0;
    return `${moveNum}. ${isWhite ? '' : '...'}${this.moves()[idx]}`;
  });

  constructor(
    private route: ActivatedRoute,
    private lichessService: LichessService
  ) {}

  ngOnInit(): void {
    const gameId = this.route.snapshot.paramMap.get('id');
    if (gameId) {
      this.lichessService.getGameById(gameId).subscribe({
        next: (game) => {
          this.game.set(game);
          if (game.moves) {
            this.moves.set(game.moves.split(' '));
          }
          this.loading.set(false);
        },
        error: () => {
          this.error.set('Errore nel caricamento della partita.');
          this.loading.set(false);
        }
      });
    }
  }

  getInitialBoard(): string[][] {
    return [
      ['r', 'n', 'b', 'q', 'k', 'b', 'n', 'r'],
      ['p', 'p', 'p', 'p', 'p', 'p', 'p', 'p'],
      ['', '', '', '', '', '', '', ''],
      ['', '', '', '', '', '', '', ''],
      ['', '', '', '', '', '', '', ''],
      ['', '', '', '', '', '', '', ''],
      ['P', 'P', 'P', 'P', 'P', 'P', 'P', 'P'],
      ['R', 'N', 'B', 'Q', 'K', 'B', 'N', 'R']
    ];
  }

  getPieceUnicode(piece: string): string {
    const pieces: Record<string, string> = {
      'K': '♔', 'Q': '♕', 'R': '♖', 'B': '♗', 'N': '♘', 'P': '♙',
      'k': '♚', 'q': '♛', 'r': '♜', 'b': '♝', 'n': '♞', 'p': '♟'
    };
    return pieces[piece] || '';
  }

  isLightSquare(row: number, col: number): boolean {
    return (row + col) % 2 === 0;
  }

  goToStart(): void {
    this.currentMoveIndex.set(-1);
    this.board.set(this.getInitialBoard());
  }

  goToEnd(): void {
    this.goToStart();
    for (let i = 0; i < this.moves().length; i++) {
      this.currentMoveIndex.set(i);
    }
  }

  nextMove(): void {
    if (this.currentMoveIndex() < this.moves().length - 1) {
      this.currentMoveIndex.update(v => v + 1);
    }
  }

  prevMove(): void {
    if (this.currentMoveIndex() > -1) {
      this.currentMoveIndex.update(v => v - 1);
    }
  }

  openOnLichess(): void {
    const game = this.game();
    if (game) {
      window.open(`https://lichess.org/${game.id}`, '_blank');
    }
  }

  getMovesList(): { num: number; white: string; black: string }[] {
    const movesArr = this.moves();
    const result = [];
    for (let i = 0; i < movesArr.length; i += 2) {
      result.push({
        num: Math.floor(i / 2) + 1,
        white: movesArr[i],
        black: movesArr[i + 1] || ''
      });
    }
    return result;
  }
}
