const makeMarkup = (obj) => {
    return `
    <div class="photo-card">
        <img src="${obj.previewURL}" alt="photo" />
        <div class="stats">
            <p class="stats-item">
            <i class="material-icons">thumb_up</i>
            ${obj.likes}
            </p>
            <p class="stats-item">
            <i class="material-icons">visibility</i>
            ${obj.views}
            </p>
            <p class="stats-item">
            <i class="material-icons">comment</i>
            ${obj.comments}
            </p>
            <p class="stats-item">
            <i class="material-icons">cloud_download</i>
            ${obj.downloads}
            </p>
        </div>
    </div>
    `;
}

const MAIN_URL = (query, page) => `https://pixabay.com/api/?image_type=photo&orientation=horizontal&q=${query}&page=${page}&per_page=12&key=55269054-ea65531ede320857fafecdcf8`

const form = document.querySelector('.search-form');
const gallery = document.querySelector('.gallery');
const loadMoreButton = document.querySelector('.load__more__button');

let currentPage = 1;

async function getPhotos(page) {
    try {
        console.log(MAIN_URL(form.query.value, page));
        const res = await fetch(MAIN_URL(form.query.value, page));
        const data = await res.json();
        return data;
    } catch (error) {
        console.log(error);
    }
}

function nextPage() {
    currentPage++;
    getPhotos(currentPage)
        .then(data => {
            console.log(data);
            data.hits.forEach(obj => {
                gallery.innerHTML += `<li>${makeMarkup(obj)}</li>`;
            })
        });
    document.querySelector('.scroll').scrollIntoView({
        behavior: 'smooth',
        block: 'end',
    });
    setTimeout(() => {
        document.querySelector('.scroll').scrollIntoView({
            behavior: 'smooth',
            block: 'end',
        });
    }, 10); // No idea why it works
}

function start() {
    currentPage = 1;
    getPhotos(currentPage)
        .then(data => {
            console.log(data);
            data.hits.forEach(obj => {
                gallery.innerHTML += `<li>${makeMarkup(obj)}</li>`;
            })
        });
}

loadMoreButton.addEventListener('click', nextPage);

form.addEventListener('submit', (ev) => {
    ev.preventDefault();
    start();
})