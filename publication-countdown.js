(() => {
  'use strict';
  const publication = Date.UTC(2026, 11, 22);
  function update() {
    const parts = new Intl.DateTimeFormat('en-US', {
      timeZone: 'America/Chicago', year: 'numeric', month: 'numeric', day: 'numeric'
    }).formatToParts(new Date());
    const get = type => Number(parts.find(part => part.type === type).value);
    const today = Date.UTC(get('year'), get('month') - 1, get('day'));
    const days = Math.max(0, Math.round((publication - today) / 86400000));
    document.querySelectorAll('[data-publication-countdown]').forEach(element => {
      element.textContent = days > 0
        ? `${days} ${days === 1 ? 'day' : 'days'} until planned publication.`
        : today === publication ? 'Planned publication day is today.' : 'Planned publication date: December 22, 2026.';
    });
  }
  update();
  setInterval(update, 60000);
  document.addEventListener('visibilitychange', update);
})();
