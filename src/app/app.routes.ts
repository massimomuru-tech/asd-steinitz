import { Routes } from '@angular/router';
import { Home } from './components/home/home';
import { DoveSiamo } from './components/dove-siamo/dove-siamo';
import { Contatti } from './components/contatti/contatti';
import { Eventi } from './components/eventi/eventi';
import { Archivio } from './components/archivio/archivio';
import { Tornei } from './components/tornei/tornei';
import { Iscrizioni } from './components/iscrizioni/iscrizioni';
import { Games } from './components/games/games';
import { GameViewer } from './components/game-viewer/game-viewer';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'dove-siamo', component: DoveSiamo },
  { path: 'contatti', component: Contatti },
  { path: 'eventi', component: Eventi },
  { path: 'archivio', component: Archivio },
  { path: 'tornei', component: Tornei },
  { path: 'iscrizioni', component: Iscrizioni },
  { path: 'partite', component: Games },
  { path: 'game/:id', component: GameViewer },
  { path: '**', redirectTo: '' }
];
