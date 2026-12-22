const toggle = document.querySelector('.nav-toggle');
const nav = document.querySelector('.nav');

toggle.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  toggle.setAttribute('aria-expanded', open);
});

nav.querySelectorAll('a').forEach((a) =>
  a.addEventListener('click', () => {
    nav.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
  })
);

// Highlight active menu item on scroll
const links = [...nav.querySelectorAll('a[href^="#"]')];
const sections = links
  .map((a) => document.querySelector(a.getAttribute('href')))
  .filter(Boolean);

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        links.forEach((l) =>
          l.classList.toggle('active', l.getAttribute('href') === '#' + e.target.id)
        );
      }
    });
  },
  { rootMargin: '-40% 0px -55% 0px' }
);
sections.forEach((s) => observer.observe(s));

const galleryImageFiles = [
  'AAC_0684.JPG',
  'AAC_0685.JPG',
  'AAC_0700.JPG',
  'AAC_0797.JPG',
  'AAC_3103.JPG',
  '_DSC0134 (1).JPG',
  '_DSC0134.JPG',
];
const galleryTrack = document.querySelector('.gallery-track');
galleryImageFiles.forEach((fileName, index) => {
  const item = document.createElement('button');
  item.className = 'gallery-item';
  item.type = 'button';
  item.setAttribute('aria-label', `छायाचित्र ${index + 1} मोठे पाहा`);

  const image = document.createElement('img');
  image.src = `photos/slideshow/${encodeURIComponent(fileName)}`;
  image.alt = `छायाचित्र ${index + 1}`;
  image.loading = 'lazy';
  image.decoding = 'async';
  item.append(image);
  galleryTrack.append(item);
});
const galleryItems = [...galleryTrack.querySelectorAll('.gallery-item')];
const galleryPrevious = document.querySelector('.gallery-previous');
const galleryNext = document.querySelector('.gallery-next');
const galleryLightbox = document.querySelector('.gallery-lightbox');
const lightboxImage = galleryLightbox.querySelector('.lightbox-image');
const lightboxClose = galleryLightbox.querySelector('.lightbox-close');
const lightboxPrevious = galleryLightbox.querySelector('.lightbox-previous');
const lightboxNext = galleryLightbox.querySelector('.lightbox-next');
let galleryIndex = 0;
let lightboxIndex = 0;

function showLightboxImage(index) {
  lightboxIndex = (index + galleryItems.length) % galleryItems.length;
  const image = galleryItems[lightboxIndex].querySelector('img');
  lightboxImage.src = image.src;
  lightboxImage.alt = image.alt;
}

function updateGallery() {
  const gap = parseFloat(getComputedStyle(galleryTrack).gap);
  const itemWidth = galleryItems[0].getBoundingClientRect().width;
  const maxIndex = Math.max(0, galleryItems.length - 3);

  galleryTrack.style.transform = `translateX(-${galleryIndex * (itemWidth + gap)}px)`;
  galleryPrevious.disabled = galleryIndex === 0;
  galleryNext.disabled = galleryIndex === maxIndex;
}

galleryPrevious.addEventListener('click', () => {
  galleryIndex = Math.max(0, galleryIndex - 1);
  updateGallery();
});

galleryNext.addEventListener('click', () => {
  galleryIndex = Math.min(galleryItems.length - 3, galleryIndex + 1);
  updateGallery();
});

galleryItems.forEach((item, index) => {
  item.addEventListener('click', () => {
    showLightboxImage(index);
    galleryLightbox.showModal();
  });
});

lightboxPrevious.addEventListener('click', () => showLightboxImage(lightboxIndex - 1));
lightboxNext.addEventListener('click', () => showLightboxImage(lightboxIndex + 1));
lightboxClose.addEventListener('click', () => galleryLightbox.close());
galleryLightbox.addEventListener('keydown', (event) => {
  if (event.key === 'ArrowLeft') showLightboxImage(lightboxIndex - 1);
  if (event.key === 'ArrowRight') showLightboxImage(lightboxIndex + 1);
});
galleryLightbox.addEventListener('click', (event) => {
  if (event.target === galleryLightbox) galleryLightbox.close();
});
window.addEventListener('resize', updateGallery);
updateGallery();
