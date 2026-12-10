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
  'AAC_0686.JPG',
  'AAC_0698.JPG',
  'AAC_0700 (1).JPG',
  'AAC_0700.JPG',
  'AAC_0701.JPG',
  'AAC_0704.JPG',
  'AAC_0797.JPG',
  'AAC_0802.JPG',
  'AAC_0809.JPG',
  'AAC_1013.JPG',
  'AAC_1174.JPG',
  'AAC_1175.JPG',
  'AAC_1277.JPG',
  'AAC_1410.JPG',
  'AAC_1415.JPG',
  'AAC_1505.JPG',
  'AAC_1817.JPG',
  'AAC_1899.JPG',
  'AAC_1981.JPG',
  'AAC_1999.JPG',
  'AAC_2083.JPG',
  'AAC_2124.JPG',
  'AAC_2150.JPG',
  'AAC_2151.JPG',
  'AAC_2293.JPG',
  'AAC_2572.JPG',
  'AAC_2620.JPG',
  'AAC_2747.JPG',
  'AAC_2753.JPG',
  'AAC_2783.JPG',
  'AAC_2804.JPG',
  'AAC_2865.JPG',
  'AAC_3034.JPG',
  'AAC_3103.JPG',
  'AAC_3115.JPG',
  'AAC_3166.JPG',
  'AAC_3168.JPG',
  'AAC_3170.JPG',
  'AAC_3178.JPG',
  'DSC_0071.JPG',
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
let galleryIndex = 0;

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

galleryItems.forEach((item) => {
  item.addEventListener('click', () => {
    const image = item.querySelector('img');
    lightboxImage.src = image.src;
    lightboxImage.alt = image.alt;
    galleryLightbox.showModal();
  });
});

lightboxClose.addEventListener('click', () => galleryLightbox.close());
galleryLightbox.addEventListener('click', (event) => {
  if (event.target === galleryLightbox) galleryLightbox.close();
});
window.addEventListener('resize', updateGallery);
updateGallery();
