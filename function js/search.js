const searchForm = document.querySelector('.catalog-search');
const searchInput = document.querySelector('#search-input');
const searchStatus = document.querySelector('#search-status');
const searchResult = document.querySelector('#search-result');
const recordTitle = document.querySelector('#song-title').textContent;
const recordArtist = document.querySelector('.song-info .eyebrow').textContent;

function normalize(text) {
    return text.toLocaleLowerCase('es').normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim();
}

searchForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const query = normalize(searchInput.value);
    const record = normalize(`${recordTitle} ${recordArtist} vinilo`);
    const found = query.length > 0 && query.split(/\s+/).every((word) => record.includes(word));

    searchResult.hidden = !found;
    searchStatus.textContent = found
        ? '1 vinilo encontrado'
        : query ? 'No encontramos ese vinilo. Prueba con otro título o artista.' : 'Escribe un título o un artista.';
});

searchInput.addEventListener('input', () => {
    searchStatus.textContent = '';
    searchResult.hidden = true;
});
