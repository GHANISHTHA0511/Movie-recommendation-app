import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export interface SearchState {
  query: string;
  genreId: number | null;
  year: number | null;
  movies: any[];
  page: number;
  scrollPosition: number;
}

@Injectable({ providedIn: 'root' })
export class MovieStateService {
  private initialState: SearchState = {
    query: '',
    genreId: null,
    year: null,
    movies: [],
    page: 1,
    scrollPosition: 0
  };

  private stateSubject = new BehaviorSubject<SearchState>(this.initialState);
  state$ = this.stateSubject.asObservable();

  getState(): SearchState {
    return this.stateSubject.value;
  }

  updateState(newState: Partial<SearchState>) {
    this.stateSubject.next({ ...this.stateSubject.value, ...newState });
  }

  reset() {
    this.stateSubject.next(this.initialState);
  }
}