const scrollDownButton = document.querySelector('.header-icon');
const scrollTopButton = document.querySelector('.scroll-top-icon');

const languageLabel = document.querySelector('.language-label');
const languageOptions = document.querySelector('.language-options');
const languageswitch = document.querySelector('.nav-icon');

const DutchSelect = document.querySelector('#dutch-flag')
const EnglishSelect = document.querySelector('#uk-flag')
const FrenchSelect = document.querySelector('#french-flag')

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

DutchSelect.addEventListener('click', () => {
    console.log('click')
    switchDocumentLang('nl');
})

EnglishSelect.addEventListener('click', () => {
    console.log('click')
    switchDocumentLang('en');
})

FrenchSelect.addEventListener('click', () => {
    console.log('click')
    switchDocumentLang('fr');
})


const setCookie = (name, value, days = 14) => {
  document.cookie = `${name}=${value}; Max-Age=${days * 86400}; Path=/; SameSite=Lax`;
};

const getCookie = (name) => {
  const match = document.cookie.match(
    new RegExp('(?:^|; )' + name + '=([^;]*)')
  );
  return match ? match[1] : undefined;
};

const documentLang = () => {
  let lang = getCookie('lang');
  const path = location.pathname;

  if (path.startsWith('/en/')) {
    setCookie('lang', 'en');
    return;
  }

  if (path.startsWith('/fr/')) {
    setCookie('lang', 'fr');
    return;
  }

  if (path === '/') {
    setCookie('lang', 'nl');
    return;
  }

  if (!lang) return;

  if (path === '/') {
    if (lang === 'en') location.replace('/en/');
    if (lang === 'fr') location.replace('/fr/');
  }
};

const switchDocumentLang = (selectedLang) => {
    setCookie('lang', selectedLang);

    if (selectedLang === 'nl') location.replace('/');
    if (selectedLang === 'en') location.replace('/en/');
    if (selectedLang === 'fr') location.replace('/fr/');
};

window.addEventListener('DOMContentLoaded', documentLang);