import { Component, OnInit } from '@angular/core';
import { ExhibitionsService, Exhibition } from './exhibitions.service';

@Component({
  selector: 'app-exhibitions',
  templateUrl: './exhibitions.html',
  styleUrl: './exhibitions.scss'
})
export class Exhibitions implements OnInit {
  exhibitions: Exhibition[] = [];

  constructor(private exhibitionsService: ExhibitionsService) {}

  ngOnInit(): void {
    this.exhibitionsService.getExhibitions().subscribe({
      next: (data) => this.exhibitions = data,
      error: (err) => console.error('Errore nel caricamento delle mostre:', err)
    });
  }
}
