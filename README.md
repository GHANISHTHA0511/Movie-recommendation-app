
# Movie Explorer Dashboard 🎬

Hi there! This is my submission for the Frontend Developer assignment. It's a responsive movie discovery app built with *Angular 15* that mimics the feel of a modern streaming platform.

## 🚀 Setup & Installation

I built this using *Node 14* compatibility as requested.

1.  *Clone the repository* (if you haven't already):
    bash
    git clone <your-repo-url-here>
    cd movie-dashboard
    

2.  *Install dependencies:*
    bash
    npm install
    

3.  *Run the application:*
    bash
    npm start
    
    The app will open automatically at http://localhost:4200.

## 🛠 Architecture & Tech Stack

I chose *Angular 15* for this project to utilize *Standalone Components*. This allowed me to keep the architecture flat and modular without the heavy boilerplate of NgModules for every single feature.

* *Framework:* Angular 15
* *Data Source:* [TMDB API](https://www.themoviedb.org/documentation/api) (The Movie Database)
* *Styling:* SCSS (Custom Dark Theme, CSS Grid)
* *State Management:* RxJS (BehaviorSubject)

## 💡 Key Design Decisions

### 1. State Management (RxJS vs. NgRx)
I considered using NgRx, but for a scope of this size, it felt like over-engineering. Instead, I implemented a lightweight MovieStateService using BehaviorSubject.
* [cite_start]*Why?* This meets the requirement to "maintain consistent state"[cite: 48]. If you search for "Action" movies, scroll down, click a movie details page, and then hit "Back", the app remembers your search query and exactly where you were scrolled to.

### 2. "Netflix-Style" UI (Custom CSS)
The requirements mentioned that pixel-perfect styling wasn't mandatory, but I wanted the UX to feel polished.
* I used *CSS Grid* for the movie list because it handles responsiveness much better than Flexbox when dealing with dynamic card widths.
* I implemented *Skeleton Loaders* (shimmer effects) instead of simple spinners to make the data fetching feel smoother.

### 3. Architecture
I separated the code into core (services, singleton logic) and features (visual components). [cite_start]This makes the codebase scalable—if we added a "User Profile" or "Watchlist" later, it would slot right in without refactoring the whole app[cite: 54].

## ⚠️ Known Limitations & Assumptions

* *API Key:* The TMDB API key is currently hardcoded in environment.ts for the sake of this demo. In a real production app, I would proxy these requests through a backend to keep the key secure.
* *Infinite Scroll:* The infinite scroll triggers based on the window height. On extremely large 4k monitors where the initial load doesn't create a scrollbar, the "next page" trigger might not fire immediately.
* *Related Movies:* I'm using the TMDB similar endpoint. For some obscure or very new movies, this API returns an empty list, so the "More Like This" section might occasionally be empty.

