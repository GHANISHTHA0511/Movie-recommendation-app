import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { environment } from 'src/environments/environment';

@Component({
  selector: 'app-movie-card',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="movie-card" [routerLink]="['/movie', movie.id]">
      <div class="image-wrapper">
        <img 
          [src]="movie.poster_path ? (baseUrl + movie.poster_path) : 'assets/placeholder.jpg'" 
          [alt]="movie.title"
          loading="lazy">
        <div class="rating-badge">
          ★ {{ movie.vote_average | number:'1.1-1' }}
        </div>
      </div>
      <div class="info">
        <h3>{{ movie.title }}</h3>
        <p>{{ movie.release_date | date:'yyyy' }}</p>
      </div>
    </div>
  `,
  styles: [`
    .movie-card {
      background: var(--bg-card);
      border-radius: 8px;
      overflow: hidden;
      transition: transform 0.2s, box-shadow 0.2s;
      cursor: pointer;
      height: 100%;

      &:hover {
        transform: translateY(-5px);
        box-shadow: 0 10px 20px rgba(0,0,0,0.5);
      }

      .image-wrapper {
        position: relative;
        aspect-ratio: 2/3;
        img { width: 100%; height: 100%; object-fit: cover; }
      }

      .rating-badge {
        position: absolute;
        top: 8px; right: 8px;
        background: rgba(0,0,0,0.7);
        padding: 4px 8px;
        border-radius: 4px;
        font-weight: bold;
        color: #fbbf24;
      }

      .info {
        padding: 12px;
        h3 { font-size: 1rem; margin: 0 0 4px 0; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
        p { margin: 0; color: var(--text-muted); font-size: 0.9rem; }
      }
    }
  `]
})
export class MovieCardComponent {
  @Input() movie: any;
  baseUrl = environment.imageBaseUrl;
}