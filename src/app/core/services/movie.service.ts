import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, catchError, of } from 'rxjs';
import { environment } from 'src/environments/environment';

export interface Movie {
  id: number;
  title: string;
  poster_path: string;
  backdrop_path: string;
  release_date: string;
  vote_average: number;
  overview: string;
  genre_ids?: number[];
}

export interface ApiResponse<T> {
  results: T[];
  page: number;
  total_pages: number;
}

@Injectable({ providedIn: 'root' })
export class MovieService {
  constructor(private http: HttpClient) { }

  // Centralized param builder
  private getParams(extras: any = {}) {
    return new HttpParams({
      fromObject: {
        api_key: environment.apiKey,
        language: 'en-US',
        include_adult: 'false',
        ...extras
      }
    });
  }

  getDiscoverMovies(page: number = 1, filters: any = {}): Observable<ApiResponse<Movie>> {
    let params = this.getParams({ page });

    if (filters.genre) params = params.set('with_genres', filters.genre);
    if (filters.year) params = params.set('primary_release_year', filters.year);
    if (filters.sortBy) params = params.set('sort_by', filters.sortBy);

    return this.http.get<ApiResponse<Movie>>(`${environment.apiUrl}/discover/movie`, { params });
  }

  searchMovies(query: string, page: number = 1): Observable<ApiResponse<Movie>> {
    const params = this.getParams({ query, page });
    return this.http.get<ApiResponse<Movie>>(`${environment.apiUrl}/search/movie`, { params });
  }

  getMovieDetails(id: number): Observable<any> {
    const params = this.getParams({ append_to_response: 'credits,similar,videos' });
    return this.http.get(`${environment.apiUrl}/movie/${id}`, { params });
  }

  getGenres(): Observable<{ genres: { id: number, name: string }[] }> {
    const params = this.getParams();
    return this.http.get<any>(`${environment.apiUrl}/genre/movie/list`, { params });
  }
}