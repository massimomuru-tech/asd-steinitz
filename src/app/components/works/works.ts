import { Component, OnInit } from '@angular/core';
import { WorksService, Work } from './works.service';

@Component({
  selector: 'app-works',
  templateUrl: './works.html',
  styleUrl: './works.scss'
})
export class Works implements OnInit {
  categories = ['Tutte', 'Pittura', 'Tecnica mista', 'Disegno', 'Installazione'];
  activeCategory = 'Tutte';
  works: Work[] = [];

  constructor(private worksService: WorksService) {}

  ngOnInit(): void {
    this.worksService.getWorks().subscribe({
      next: (data) => this.works = data,
      error: (err) => console.error('Errore nel caricamento delle opere:', err)
    });
  }

  get filteredWorks(): Work[] {
    if (this.activeCategory === 'Tutte') return this.works;
    return this.works.filter(w => w.category === this.activeCategory);
  }
}
