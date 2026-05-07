let isGym = true;

  function togglePage() {
    isGym = !isGym;

    const gymPage  = document.getElementById('gym-page');
    const cafePage = document.getElementById('cafe-page');
    const pill     = document.getElementById('togglePill');
    const text     = document.getElementById('toggleText');

    if (isGym) {
      cafePage.classList.add('hidden');
      gymPage.classList.remove('hidden');
      gymPage.scrollTop = 0;
      pill.className   = 'toggle-pill gym-mode';
      text.textContent = 'Ir al Café ☕';
    } else {
      gymPage.classList.add('hidden');
      cafePage.classList.remove('hidden');
      cafePage.scrollTop = 0;
      pill.className   = 'toggle-pill cafe-mode';
      text.textContent = 'Ir al Gym 🏋️';
    }
  }