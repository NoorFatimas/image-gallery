const filterBtns = document.querySelectorAll('.filter-btn');
const galleryItems = document.querySelectorAll('.gallery-item');
const themeToggle = document.getElementById('themeToggle');
const body = document.body;

// Lightbox elements
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');
const closeLightbox = document.getElementById('closeLightbox');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const saveBtn = document.getElementById('saveBtn');

let currentIndex = 0;

// Favourites
let favourites = JSON.parse(localStorage.getItem('favourites')) || [];

// --- Theme Toggle ---
themeToggle.addEventListener('click', () => {
    body.classList.toggle('dark');
    themeToggle.textContent = body.classList.contains('dark') ? '☀️ Light Mode' : '🌙 Dark Mode';
});

// --- Filter Buttons ---
filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelector('.filter-btn.active').classList.remove('active');
        btn.classList.add('active');

        const filter = btn.dataset.filter;
        galleryItems.forEach(item => {
            const imgSrc = item.querySelector('img').src;

            if (filter === 'all') {
                item.style.display = 'block';
            } else if (filter === 'favourites') {
                if (favourites.includes(imgSrc)) {
                    item.style.display = 'block';
                } else {
                    item.style.display = 'none';
                }
            } else {
                if (item.classList.contains(filter)) {
                    item.style.display = 'block';
                } else {
                    item.style.display = 'none';
                }
            }
        });
    });
});

// --- Lightbox Open ---
galleryItems.forEach((item, index) => {
    const img = item.querySelector('img');
    img.addEventListener('click', () => {
        openLightbox(index);
    });
});

function openLightbox(index) {
    currentIndex = index;
    lightbox.style.display = 'flex';
    lightboxImg.src = galleryItems[index].querySelector('img').src;

    // Update Save Button text
    updateSaveButton();
}

closeLightbox.addEventListener('click', () => {
    lightbox.style.display = 'none';
});

prevBtn.addEventListener('click', () => {
    currentIndex = (currentIndex - 1 + galleryItems.length) % galleryItems.length;
    lightboxImg.src = galleryItems[currentIndex].querySelector('img').src;
    updateSaveButton();
});

nextBtn.addEventListener('click', () => {
    currentIndex = (currentIndex + 1) % galleryItems.length;
    lightboxImg.src = galleryItems[currentIndex].querySelector('img').src;
    updateSaveButton();
});

// --- Save Button in Lightbox ---
saveBtn.addEventListener('click', () => {
    const imgSrc = lightboxImg.src;

    if (favourites.includes(imgSrc)) {
        favourites = favourites.filter(fav => fav !== imgSrc);
    } else {
        favourites.push(imgSrc);
    }

    localStorage.setItem('favourites', JSON.stringify(favourites));
    updateSaveButton();
});

function updateSaveButton() {
    const imgSrc = lightboxImg.src;
    if (favourites.includes(imgSrc)) {
        saveBtn.textContent = '⭐ Remove from Favourites';
    } else {
        saveBtn.textContent = '⭐ Save to Favourites';
    }
}