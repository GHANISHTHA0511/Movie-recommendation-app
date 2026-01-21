import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { MovieService } from 'src/app/core/services/movie.service';
import { environment } from 'src/environments/environment';
import { MovieCardComponent } from '../movie-card/movie-card.component';

@Component({
  selector: 'app-movie-details',
  standalone: true,
  imports: [CommonModule, RouterModule, MovieCardComponent],
  template: `
    <div class="details-page" *ngIf="movie">
      <div class="hero" [style.backgroundImage]="'linear-gradient(to bottom, rgba(20,20,20,0.5), #141414), url(' + backdropUrl + movie.backdrop_path + ')'">
        <div class="container hero-content">
          <img [src]="posterUrl + movie.poster_path" class="poster">
          <div class="info">
            <h1>{{ movie.title }} <span class="year">({{ movie.release_date | date:'yyyy' }})</span></h1>
            
            <div class="meta">
              <span class="rating">★ {{ movie.vote_average | number:'1.1-1' }}</span>
              <span class="runtime">{{ movie.runtime }} min</span>
            </div>

            <div class="genres">
              <span *ngFor="let g of movie.genres" class="pill">{{ g.name }}</span>
            </div>

            <p class="tagline" *ngIf="movie.tagline">{{ movie.tagline }}</p>
            
            <h3>Overview</h3>
            <p class="overview">{{ movie.overview }}</p>

            <a *ngIf="trailerKey" [href]="'https://youtube.com/watch?v=' + trailerKey" target="_blank" class="btn-primary">
              ▶ Watch Trailer
            </a>
          </div>
        </div>
      </div>

      <div class="container related-section">
        <h2>More Like This</h2>
        <div class="scroll-row">
          <app-movie-card *ngFor="let m of relatedMovies" [movie]="m" class="card-item"></app-movie-card>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .hero {
      background-size: cover;
      background-position: center;
      min-height: 80vh;
      display: flex;
      align-items: center;
    }
    .hero-content {
      display: flex;
      gap: 40px;
      margin-top: 60px;
      
      @media(max-width: 768px) { flex-direction: column; }
    }
    .poster {
      width: 300px;
      border-radius: 12px;
      box-shadow: 0 0 40px rgba(0,0,0,0.5);
    }
    .info {
      max-width: 800px;
      h1 { font-size: 3rem; margin-bottom: 0.5rem; }
      .year { font-weight: 300; opacity: 0.8; }
    }
    .pill {
      background: rgba(255,255,255,0.1);
      padding: 5px 12px;
      border-radius: 20px;
      font-size: 0.9rem;
      margin-right: 8px;
    }
    .btn-primary {
      display: inline-block;
      margin-top: 20px;
      padding: 12px 24px;
      background: var(--primary);
      color: white;
      text-decoration: none;
      border-radius: 4px;
      font-weight: bold;
    }
    .scroll-row {
      display: flex;
      overflow-x: auto;
      gap: 16px;
      padding-bottom: 20px;
      &::-webkit-scrollbar { height: 8px; }
      &::-webkit-scrollbar-thumb { background: #444; border-radius: 4px; }
      
      .card-item { min-width: 160px; width: 160px; }
    }
  `]
})
export class MovieDetailsComponent implements OnInit {
  movie: any;
  relatedMovies: any[] = [];
  trailerKey: string | null = null;
  backdropUrl = environment.backdropBaseUrl;
  posterUrl = environment.imageBaseUrl;

  constructor(
    private route: ActivatedRoute,
    private movieService: MovieService
  ) { }

  ngOnInit() {
    this.route.params.subscribe(params => {
      const id = params['id'];
      window.scrollTo(0, 0);
      this.loadDetails(id);
    });
  }

  loadDetails(id: number) {
    this.movieService.getMovieDetails(id).subscribe(res => {
      this.movie = res;
      this.relatedMovies = res.similar?.results || [];
      const trailer = res.videos?.results.find((v: any) => v.type === 'Trailer');
      this.trailerKey = trailer ? trailer.key : null;
    });
  }
}