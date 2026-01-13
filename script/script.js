const languageLabel = document.querySelector('.language-label');
const languageOptions = document.querySelector('.language-options');
const languageswitch = document.querySelector('.nav-icon');

const scrollDownButton = document.querySelector('.header-icon');
const scrollTopButton = document.querySelector('.scroll-top-icon');


languageswitch.addEventListener('click', () => {
    languageLabel.style.display = 'none';
    languageOptions.style.display = 'flex';
});

languageOptions.addEventListener('click', () => {
    languageLabel.style.display = 'flex';
    languageOptions.style.display = 'none';
});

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