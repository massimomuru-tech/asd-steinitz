import { Component, OnInit } from '@angular/core';
import { Chess } from 'chess.js';
import { LichessService, StudyChapter } from '../../services/lichess.service';

interface Partita {
  id: number;
  bianco: string;
  nero: string;
  risultato: string;
  evento: string;
  data: string;
  pgn: string;
  lichessUrl?: string;
}

interface PgnMove {
  moveNumber: number;
  white: string;
  black?: string;
}

@Component({
  selector: 'app-archivio',
  templateUrl: './archivio.html',
  styleUrl: './archivio.scss'
})
export class Archivio implements OnInit {
  partite: Partita[] = [
    {
      id: 1,
      bianco: 'Rossi Marco',
      nero: 'Bianchi Luca',
      risultato: '1-0',
      evento: 'Torneo Sociale 2026',
      data: '15 Marzo 2026',
      pgn: '1. e4 e5 2. Nf3 Nc6 3. Bb5 a6 4. Ba4 Nf6 5. O-O Be7 6. Re1 b5 7. Bb3 d6 8. c3 O-O 9. h3 Nb8 10. d4 Nbd7 11. Nbd2 Bb7 12. Bc2 Re8 13. Nf1 Bf8 14. Ng3 g6 15. Bg5 h6 16. Bd2 Bg7 17. a4 c5 18. d5 c4 19. b4 Nh5 20. Nxh5 gxh5 21. g3 Nf6 22. Nh2 Kh7 23. f3 Rg8 24. Kh1 Qe7 25. Nf1 Raf8 26. Ng3 Qe8 27. Be3 Nh7 28. Qd2 f5 29. exf5 Rxf5 30. Nxf5 1-0'
    },
    {
      id: 2,
      bianco: 'Verdi Anna',
      nero: 'Neri Paolo',
      risultato: '0-1',
      evento: 'Campionato Regionale 2026',
      data: '22 Febbraio 2026',
      pgn: '1. d4 Nf6 2. c4 g6 3. Nc3 Bg7 4. e4 d6 5. Nf3 O-O 6. Be2 e5 7. O-O Nc6 8. d5 Ne7 9. Ne1 Nd7 10. Nd3 f5 11. f3 f4 12. b4 g5 13. c5 Nf6 14. a4 h5 15. Ba3 Rf7 16. cxd6 cxd6 17. a5 g4 18. Nb5 g3 19. h3 Bf8 20. Nxa7 Bd7 21. Nc6 bxc6 22. dxc6 Bc8 23. Bb2 Ng6 24. Rc1 Nh4 25. Kh1 Nxg2 0-1'
    },
    {
      id: 3,
      bianco: 'Gialli Stefano',
      nero: 'Blu Roberto',
      risultato: '1/2-1/2',
      evento: 'Open Invernale 2026',
      data: '10 Gennaio 2026',
      pgn: '1. c4 e6 2. Nc3 d5 3. d4 Nf6 4. cxd5 exd5 5. Bg5 Be7 6. e3 O-O 7. Bd3 Nbd7 8. Qc2 Re8 9. Nge2 Nf8 10. O-O c6 11. Rab1 Bd6 12. Kh1 Ng6 13. f3 Be6 14. Bf2 Rc8 15. e4 dxe4 16. fxe4 Bg4 17. Ng3 Bc7 18. Be2 Bxe2 19. Qxe2 Qd7 20. Rbd1 Bb6 1/2-1/2'
    },
    {
      id: 4,
      bianco: 'Russo Giuseppe',
      nero: 'Colombo Maria',
      risultato: '1-0',
      evento: 'Torneo Lampo Febbraio',
      data: '5 Febbraio 2026',
      pgn: '1. e4 c5 2. Nf3 d6 3. d4 cxd4 4. Nxd4 Nf6 5. Nc3 a6 6. Be2 e5 7. Nb3 Be7 8. O-O O-O 9. Kh1 b5 10. a3 Bb7 11. f3 Nbd7 12. Be3 Nb6 13. Qd2 Nfd7 14. Rfd1 Rc8 15. a4 bxa4 16. Nxa4 Nxa4 17. Rxa4 Nc5 18. Ra1 d5 19. exd5 Qxd5 20. Qxd5 Bxd5 21. Nc1 Rfd8 22. Nd3 Nxd3 23. Rxd3 Bc4 24. Bxc4 Rxd3 25. cxd3 Rxc4 1-0'
    }
  ];

  studyLoading = false;

  selectedPartita: Partita | null = null;

  constructor(private lichessService: LichessService) {
    this.initBoard();
  }

  ngOnInit(): void {
    this.loadStudy();
  }

  loadStudy(): void {
    this.studyLoading = true;
    this.lichessService.getStudyChapters('GLTz7Cx5').subscribe({
      next: (chapters) => {
        const studyPartite = chapters.map((ch, i) => this.chapterToPartita(ch, this.partite.length + i + 1));
        this.partite = [...studyPartite, ...this.partite];
        this.studyLoading = false;
      },
      error: () => {
        this.studyLoading = false;
      }
    });
  }

  private chapterToPartita(chapter: StudyChapter, id: number): Partita {
    return {
      id,
      bianco: chapter.white || '?',
      nero: chapter.black || '?',
      risultato: chapter.result || '*',
      evento: chapter.studyName || 'Studio Lichess',
      data: chapter.date ? chapter.date.replace(/\./g, '/') : '',
      pgn: chapter.moves,
      lichessUrl: chapter.chapterUrl
    };
  }

  // Chess board state
  board: string[][] = [];
  currentMoveIndex = 0;
  moves: string[] = [];
  parsedMoves: PgnMove[] = [];
  isPlaying = false;
  playInterval: ReturnType<typeof setInterval> | null = null;

  // Piece unicode map
  readonly pieceSymbols: Record<string, string> = {
    'K': '♔', 'Q': '♕', 'R': '♖', 'B': '♗', 'N': '♘', 'P': '♙',
    'k': '♚', 'q': '♛', 'r': '♜', 'b': '♝', 'n': '♞', 'p': '♟'
  };

  readonly files = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'];
  readonly ranks = ['8', '7', '6', '5', '4', '3', '2', '1'];

  positions: string[] = [];

  initBoard() {
    this.board = [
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

  selectPartita(partita: Partita) {
    this.stopAutoPlay();
    this.selectedPartita = partita;
    this.parsePgn(partita.pgn);
    this.currentMoveIndex = 0;
    this.replayToMove(0);
  }

  parsePgn(pgn: string) {
    // Remove comments and variations
    let clean = pgn.replace(/\{[^}]*\}/g, '').replace(/\([^)]*\)/g, '');
    // Remove result
    clean = clean.replace(/\s*(1-0|0-1|1\/2-1\/2|\*)\s*$/, '');
    // Extract individual moves
    const tokens = clean.split(/\s+/).filter(t => t && !t.match(/^\d+\.+$/));
    // Remove move numbers
    this.moves = [];
    for (const token of tokens) {
      const moveStr = token.replace(/^\d+\.+/, '');
      if (moveStr) {
        this.moves.push(moveStr);
      }
    }

    // Build positions using Chess.js-like logic with simple board tracking
    this.positions = [];
    this.buildPositions();
  }

  buildPositions() {
    const chess = new Chess();
    this.positions = [chess.fen()];

    for (const move of this.moves) {
      const result = chess.move(move);
      if (result) {
        this.positions.push(chess.fen());
      }
    }
  }

  fenToBoard(fen: string) {
    const rows = fen.split(' ')[0].split('/');
    this.board = rows.map(row => {
      const result: string[] = [];
      for (const ch of row) {
        if (ch >= '1' && ch <= '8') {
          for (let i = 0; i < parseInt(ch); i++) result.push('');
        } else {
          result.push(ch);
        }
      }
      return result;
    });
  }

  replayToMove(moveIndex: number) {
    if (moveIndex >= 0 && moveIndex <= this.positions.length - 1) {
      this.currentMoveIndex = moveIndex;
      this.fenToBoard(this.positions[moveIndex]);
    }
  }

  firstMove() { this.stopAutoPlay(); this.replayToMove(0); }
  prevMove() { this.stopAutoPlay(); this.replayToMove(this.currentMoveIndex - 1); }
  nextMove() { this.replayToMove(this.currentMoveIndex + 1); }
  lastMove() { this.stopAutoPlay(); this.replayToMove(this.positions.length - 1); }

  toggleAutoPlay() {
    if (this.isPlaying) {
      this.stopAutoPlay();
    } else {
      this.isPlaying = true;
      this.playInterval = setInterval(() => {
        if (this.currentMoveIndex < this.positions.length - 1) {
          this.nextMove();
        } else {
          this.stopAutoPlay();
        }
      }, 1200);
    }
  }

  stopAutoPlay() {
    this.isPlaying = false;
    if (this.playInterval) {
      clearInterval(this.playInterval);
      this.playInterval = null;
    }
  }

  getPieceSymbol(piece: string): string {
    return this.pieceSymbols[piece] || '';
  }

  isLightSquare(row: number, col: number): boolean {
    return (row + col) % 2 === 0;
  }

  getMoveDisplay(): PgnMove[] {
    const result: PgnMove[] = [];
    for (let i = 0; i < this.moves.length; i += 2) {
      result.push({
        moveNumber: Math.floor(i / 2) + 1,
        white: this.moves[i],
        black: this.moves[i + 1]
      });
    }
    return result;
  }

  isMoveActive(moveIndex: number): boolean {
    return moveIndex + 1 === this.currentMoveIndex;
  }

  goToMove(moveIndexInList: number) {
    this.stopAutoPlay();
    this.replayToMove(moveIndexInList + 1);
  }

  closeBoard() {
    this.stopAutoPlay();
    this.selectedPartita = null;
  }
}
