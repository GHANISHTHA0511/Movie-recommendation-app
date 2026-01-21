import { Component, OnInit, HostListener, ViewChild, ElementRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { Subject } from 'rxjs';
import { debounceTime, distinctUntilChanged } from 'rxjs/operators';

import { MovieService } from 'src/app/core/services/movie.service';
import { MovieStateService } from 'src/app/core/services/movie-state.service';
import { MovieCardComponent } from '../movie-card/movie-card.component';

@Component({
  selector: 'app-movie-list',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule, MovieCardComponent],
  template: `
    <div class="container">
      <header class="controls">
        <h1 class="logo">Movie<span>Explorer</span></h1>
        
        <div class="search-bar">
          <input 
            type="text" 
            [(ngModel)]="searchQuery" 
            (ngModelChange)="onSearch($event)"
            placeholder="Search movies...">
        </div>

        <div class="filters">
          <select [(ngModel)]="selectedGenre" (change)="applyFilters()">
            <option [ngValue]="null">All Genres</option>
            <option *ngFor="let g of genres" [value]="g.id">{{ g.name }}</option>
          </select>
          
          <select [(ngModel)]="selectedYear" (change)="applyFilters()">
            <option [ngValue]="null">All Years</option>
            <option *ngFor="let y of years" [value]="y">{{ y }}</option>
          </select>
        </div>
      </header>

      <div class="grid-layout" *ngIf="movies.length > 0; else noResults">
        <app-movie-card *ngFor="let m of movies" [movie]="m"></app-movie-card>
      </div>

      <div *ngIf="isLoading" class="loader">Loading...</div>
      <div *ngIf="error" class="error-banner">{{ error }}</div>
      
      <ng-template #noResults>
        <div class="empty-state" *ngIf="!isLoading">
          <h2>No movies found</h2>
          <p>Try adjusting your search or filters.</p>
        </div>
      </ng-template>
    </div>
  `,
  styleUrls: ['./movie-list.component.scss']
})
export class MovieListComponent implements OnInit {
  movies: any[] = [];
  genres: any[] = [];
  years: number[] = Array.from({ length: 30 }, (_, i) => new Date().getFullYear() - i);
  searchQuery = '';
  selectedGenre: number | null = null;
  selectedYear: number | null = null;
  page = 1;
  isLoading = false;
  error = '';

  private searchSubject = new Subject<string>();

  constructor(
    private movieService: MovieService,
    private stateService: MovieStateService
  ) { }

  ngOnInit() {
    this.loadGenres();
    const state = this.stateService.getState();
    if (state.movies.length > 0) {
      this.movies = state.movies;
      this.searchQuery = state.query;
      this.selectedGenre = state.genreId;
      this.selectedYear = state.year;
      this.page = state.page;
      setTimeout(() => window.scrollTo(0, state.scrollPosition), 0);
    } else {
      this.fetchMovies();
    }
    this.searchSubject.pipe(
      debounceTime(500),
      distinctUntilChanged()
    ).subscribe(query => {
      this.resetList();
      this.fetchMovies();
    });
  }

  @HostListener('window:scroll')
  onScroll() {
  }

  ngOnDestroy() {
    this.stateService.updateState({
      query: this.searchQuery,
      genreId: this.selectedGenre,
      year: this.selectedYear,
      movies: this.movies,
      page: this.page,
      scrollPosition: window.scrollY
    });
  }

  onSearch(query: string) {
    this.searchSubject.next(query);
  }

  applyFilters() {
    this.resetList();
    this.fetchMovies();
  }

  resetList() {
    this.movies = [];
    this.page = 1;
  }

  fetchMovies() {
    this.isLoading = true;
    this.error = '';

    const obs = this.searchQuery
      ? this.movieService.searchMovies(this.searchQuery, this.page)
      : this.movieService.getDiscoverMovies(this.page, { genre: this.selectedGenre, year: this.selectedYear });

    obs.subscribe({
      next: (res) => {
        this.movies = [...this.movies, ...res.results];
        this.isLoading = false;
      },
      error: (err) => {
        this.error = 'Failed to load movies. Please try again.';
        this.isLoading = false;
      }
    });
  }

  loadGenres() {
    this.movieService.getGenres().subscribe(res => this.genres = res.genres);
  }

  @HostListener('window:scroll', ['$event'])
  onWindowScroll() {
    if ((window.innerHeight + window.scrollY) >= document.body.offsetHeight - 500 && !this.isLoading) {
      this.page++;
      this.fetchMovies();
    }
  }
}