// No keys and no login: data comes from Apple's free iTunes Search API.
const API = 'https://itunes.apple.com';
const COUNTRY = 'IN';
const $ = (id) => document.getElementById(id);

let artist = null;
let releases = [];
let type = 'album';
let latest = 0; // ignores answers from older searches
const cache = new Map();

// JSONP loads the data as a script, so it also works from a double-clicked file.
function itunes(path, params) {
  const key = `${path}?${new URLSearchParams({ ...params, country: COUNTRY })}`;
  if (cache.has(key)) return Promise.resolve(cache.get(key));

  return new Promise((resolve, reject) => {
    const callback = `itunes_${Date.now()}_${Math.floor(Math.random() * 1e6)}`;
    const script = document.createElement('script');
    const finish = (data) => {
      clearTimeout(timer);
      script.remove();
      window[callback] = () => {};
      if (data) { cache.set(key, data.results); resolve(data.results); }
      else reject(new Error('Could not load results. Check your internet, wait a minute and search again.'));
    };
    const timer = setTimeout(() => finish(), 12000);
    window[callback] = finish;
    script.onerror = () => finish();
    script.src = `${API}/${key}&callback=${callback}`;
    document.head.append(script);
  });
}

async function search(name) {
  const id = ++latest;
  $('results').hidden = true;
  $('artists').replaceChildren();
  $('message').textContent = 'Searching…';
  try {
    const found = await itunes('search', { term: name, entity: 'musicArtist', attribute: 'artistTerm', limit: 5 });
    if (id !== latest) return;
    if (!found.length) return ($('message').textContent = 'No artist found. Check the spelling.');

    const best = found.find((a) => a.artistName.toLowerCase() === name.toLowerCase()) || found[0];
    if (found.length > 1) {
      $('artists').replaceChildren(...found.map((item) => {
        const button = document.createElement('button');
        button.type = 'button';
        button.textContent = item.primaryGenreName ? `${item.artistName} · ${item.primaryGenreName}` : item.artistName;
        button.dataset.id = item.artistId;
        button.onclick = () => choose(item);
        return button;
      }));
    }
    choose(best);
  } catch (error) {
    if (id === latest) $('message').textContent = error.message;
  }
}

async function choose(found) {
  const id = ++latest;
  artist = found;
  releases = [];
  type = 'album';
  document.querySelectorAll('#artists button').forEach((b) => b.setAttribute('aria-pressed', b.dataset.id === String(found.artistId)));
  $('name').textContent = found.artistName;
  $('count').textContent = 'Loading…';
  $('message').textContent = '';
  $('results').hidden = false;
  document.querySelector('.tabs').hidden = true;
  $('grid').replaceChildren(...Array.from({ length: 5 }, () => Object.assign(document.createElement('div'), { className: 'skeleton' })));

  try {
    const items = await itunes('lookup', { id: found.artistId, entity: 'album', limit: 200 });
    if (id !== latest) return;
    releases = items
      .filter((item) => item.wrapperType === 'collection')
      .sort((a, b) => (b.releaseDate || '').localeCompare(a.releaseDate || ''));
    document.querySelector('.tabs').hidden = false;
    render();
  } catch (error) {
    if (id !== latest) return;
    $('grid').replaceChildren();
    $('count').textContent = '';
    $('message').textContent = error.message;
  }
}

const SUFFIX = / - (Single|EP)$/;
const groupOf = (release) => (SUFFIX.test(release.collectionName) ? 'single' : 'album');

function render() {
  const shown = releases.filter((release) => groupOf(release) === type);
  document.querySelectorAll('.tabs button').forEach((b) => b.setAttribute('aria-pressed', b.dataset.type === type));
  $('count').textContent = `${shown.length} ${shown.length === 1 ? 'release' : 'releases'}`;
  $('message').textContent = shown.length ? '' : 'Nothing here. Try another tab.';
  $('grid').replaceChildren(...shown.map(card));
}

function link(className, href, text) {
  return Object.assign(document.createElement('a'), { className, href, textContent: text, target: '_blank', rel: 'noopener' });
}

function card(release) {
  const element = document.createElement('article');
  element.className = 'album';

  const cover = document.createElement('div');
  cover.className = 'cover';
  cover.textContent = '♪';
  const image = document.createElement('img');
  image.alt = '';
  image.loading = 'lazy';
  image.onerror = () => image.remove(); // keeps the ♪ placeholder
  image.src = (release.artworkUrl100 || '').replace('100x100', '400x400');
  cover.append(image);

  const name = release.collectionName.replace(SUFFIX, '');
  const title = Object.assign(document.createElement('h3'), { textContent: name });
  const year = Object.assign(document.createElement('p'), { textContent: release.releaseDate?.slice(0, 4) || 'Year unknown' });
  const spotify = link('open', `https://open.spotify.com/search/${encodeURIComponent(`${name} ${artist.artistName}`)}`, 'Open in Spotify ↗');
  const apple = link('apple', release.collectionViewUrl, 'View on Apple Music');

  element.append(cover, title, year, spotify, apple);
  return element;
}

$('search').onsubmit = (event) => {
  event.preventDefault();
  const name = $('query').value.trim();
  if (name) search(name);
};

document.querySelectorAll('.tabs button').forEach((button) => {
  button.onclick = () => { type = button.dataset.type; render(); };
});

['Arijit Singh', 'Taylor Swift', 'The Weeknd', 'Alan Walker'].forEach((name) => {
  const chip = Object.assign(document.createElement('button'), { type: 'button', textContent: name });
  chip.onclick = () => { $('query').value = name; search(name); };
  $('ideas').append(chip);
});
