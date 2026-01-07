const languageLabel = document.querySelector('.language-label');
const languageOptions = document.querySelector('.language-options');
const languageswitch = document.querySelector('.nav-icon');


languageswitch.addEventListener('click', () => {
    console.log('clicked');
    languageLabel.style.display = 'none';
    languageOptions.style.display = 'flex';
});

languageOptions.addEventListener('click', () => {
    console.log('clicked');
    languageLabel.style.display = 'flex';
    languageOptions.style.display = 'none';
});