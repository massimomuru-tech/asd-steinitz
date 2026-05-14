import { Routes } from '@angular/router';
import { Home } from './components/home/home';
import { Bio } from './components/bio/bio';
import { Works } from './components/works/works';
import { Exhibitions } from './components/exhibitions/exhibitions';
import { Contact } from './components/contact/contact';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'biografia', component: Bio },
  { path: 'opere', component: Works },
  { path: 'mostre', component: Exhibitions },
  { path: 'contatti', component: Contact },
  { path: '**', redirectTo: '' }
];
