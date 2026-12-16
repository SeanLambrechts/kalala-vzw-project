const scrollDownButton = document.querySelector('.header-icon');
const scrollTopButton = document.querySelector('.scroll-top-icon');

const languageLabel = document.querySelector('.language-label');
const languageOptions = document.querySelector('.language-options');
const languageswitch = document.querySelector('.nav-icon');

const yearTabs = document.querySelectorAll('.year-tab');
const yearPanels = document.querySelectorAll('.year-panel');

const YEAR = document.querySelector('.year');

const currentYear = new Date().getFullYear();
YEAR.textContent = currentYear;

scrollDownButton.addEventListener('click', () => {
    window.scrollTo({
        top: document.querySelector('.about-us-container').offsetTop,
        behavior: 'smooth'
    });
});

scrollTopButton.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});


languageswitch.addEventListener('click', () => {
    languageLabel.style.display = 'none';
    languageOptions.style.display = 'flex';
});

languageOptions.addEventListener('click', () => {
    languageLabel.style.display = 'flex';
    languageOptions.style.display = 'none';
});

yearTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
        const year = tab.dataset.year;

        yearTabs.forEach((t) => {
            t.classList.toggle('active', t === tab);
            t.setAttribute('aria-selected', t === tab);
        });

        yearPanels.forEach((panel) => {
            panel.hidden = panel.dataset.year !== year;
        });
    });
});

const galleryButtons = document.querySelectorAll('.gallery-open');

galleryButtons.forEach((button) => {
    button.addEventListener('click', () => {
        const dialog = document.getElementById(button.dataset.dialog);
        dialog.showModal();
    });
});

const galleries = document.querySelectorAll('.event-gallery');

galleries.forEach((dialog) => {
    dialog.addEventListener('click', (e) => {
        if (e.target === dialog) {
            dialog.close();
        }
    });
});
