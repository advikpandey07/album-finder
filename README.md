# 🎵 Album Finder

Search any artist, browse their albums and singles, and open one in Spotify to save it.
**No API keys, no login, no installation.** Plain HTML, CSS and JavaScript.

## Website:- https://album-finder-nine.vercel.app/

# Home screen <img width="1280" height="900" alt="home" src="https://github.com/user-attachments/assets/20137f4e-a219-4dbb-9fb3-7413f75de6c7" />


## Features
- Search by artist name, with a choice of matching artists
- Albums and Singles & EPs tabs, newest first
- **Open in Spotify** and **View on Apple Music** links on every release
- Works from a double-clicked file or any static host
- Responsive layout for phones and desktops

## Screenshots
*Captured with sample data and placeholder artwork.*

# Result <img width="1280" height="900" alt="results" src="https://github.com/user-attachments/assets/ec470e7b-ce4f-4d41-902e-311f5e06bfb3" />

# Result on Mobile 
<img width="390" height="844" alt="mobile" src="https://github.com/user-attachments/assets/2d1fdcba-f945-4828-b965-25d59d57e88e" />


## Workflow
```mermaid
flowchart TD
    A[Type an artist name] --> B[Search artists<br>iTunes Search API]
    B -->|No match| C[Show message]
    B -->|Matches| D[Pick best match<br>or choose another]
    D --> E[Look up releases]
    E --> F[Sort newest first and<br>split into Albums / Singles & EPs]
    F --> G[Open in Spotify]
    G --> H[Save inside your own Spotify account]
```

## Project structure
```
album-finder/
├── index.html          # Page layout
├── style.css           # Design and responsive rules
├── script.js           # Search, data loading and rendering
├── docs/screenshots/   # Images used in this README
├── .gitignore
├── LICENSE
└── README.md
```

## Run it
```bash
git clone https://github.com/YOUR-USERNAME/album-finder.git
```
Open `index.html` in a browser. An internet connection is needed.

## How it works
`script.js` requests data with JSONP, so no server is needed. Results are cached while the page is open.

## Limitations
- About 20 requests per minute per visitor
- Up to 200 releases per artist
- The catalogue comes from Apple (India store), so it may differ from Spotify's.
  Change `COUNTRY` in `script.js` for another store.
- Saving happens inside Spotify, not in this app

## Credits
Data and artwork from the [iTunes Search API](https://performance-partners.apple.com/resources/documentation/itunes-store-web-service-search-api/).
Artwork belongs to its owners. Not affiliated with Apple or Spotify.

## License

[MIT License]

Copyright (c) 2026 

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.


## Author
**Advik Pandey**
