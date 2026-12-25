const filters = document.querySelector('.filters');
if (filters) {
  const entries = document.querySelectorAll('.publication');
  const statusLine = document.querySelector('[role="status"]');
  const buttons = filters.querySelectorAll('button');
  for (const button of buttons) {
    button.addEventListener('click', () => {
      const filter = button.dataset.kind;
      let visible = 0;
      for (const entry of entries) {
        const kind = entry.dataset.kind;
        const other = kind === 'Workshop paper' || kind === 'Conference abstract';
        entry.hidden = !(filter === 'all' || filter === kind || (filter === 'other' && other));
        if (!entry.hidden) visible++;
      }
      for (const item of buttons) item.setAttribute('aria-pressed', String(item === button));
      statusLine.textContent = visible + (visible === 1 ? ' publication' : ' publications');
    });
  }
  filters.hidden = false;
}

const research = document.getElementById('research');
if (research) {
  const aboutLink = document.querySelector('nav [data-section="about"]');
  const researchLink = document.querySelector('nav [data-section="research"]');
  function updateSection() {
    const readingResearch = research.getBoundingClientRect().top < 120;
    const current = readingResearch ? researchLink : aboutLink;
    const previous = readingResearch ? aboutLink : researchLink;
    if (current.hasAttribute('aria-current')) return;
    previous.removeAttribute('aria-current');
    current.setAttribute('aria-current', 'location');
  }
  updateSection();
  window.addEventListener('scroll', updateSection, { passive: true });
  window.addEventListener('resize', updateSection);
}
