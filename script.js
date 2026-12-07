document.addEventListener('DOMContentLoaded', () => {
  const menuButton = document.querySelector('.menu');
  const nav = document.querySelector('#nav');
  const dropdown = document.querySelector('.drop');
  const dropdownButton = document.querySelector('.dropbtn');

  const closeDropdown = () => {
    if (!dropdown || !dropdownButton) return;
    dropdown.classList.remove('open');
    dropdownButton.setAttribute('aria-expanded', 'false');
  };

  const closeNavigation = () => {
    if (nav) nav.classList.remove('open');
    if (menuButton) {
      menuButton.setAttribute('aria-expanded', 'false');
      menuButton.setAttribute('aria-label', 'Open navigation');
    }
    closeDropdown();
  };

  if (menuButton && nav) {
    menuButton.addEventListener('click', () => {
      const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
      menuButton.setAttribute('aria-expanded', String(!isOpen));
      menuButton.setAttribute('aria-label', isOpen ? 'Open navigation' : 'Close navigation');
      nav.classList.toggle('open', !isOpen);
      if (isOpen) closeDropdown();
    });
  }

  if (dropdown && dropdownButton) {
    dropdownButton.addEventListener('click', (event) => {
      event.stopPropagation();
      const isOpen = dropdownButton.getAttribute('aria-expanded') === 'true';
      dropdown.classList.toggle('open', !isOpen);
      dropdownButton.setAttribute('aria-expanded', String(!isOpen));
    });
  }

  document.addEventListener('click', (event) => {
    if (dropdown && !dropdown.contains(event.target)) closeDropdown();
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      closeNavigation();
      if (menuButton && window.matchMedia('(max-width: 650px)').matches) menuButton.focus();
    }
  });

  if (nav) {
    nav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeNavigation);
    });
  }

  const year = document.querySelector('#year');
  if (year) year.textContent = new Date().getFullYear();
});