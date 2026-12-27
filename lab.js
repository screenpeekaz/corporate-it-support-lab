const storageKey = 'ym-support-v1';
const exercises = [...document.querySelectorAll('article section')];
const nav = document.querySelector('nav');
const progress = document.querySelector('progress');
const note = document.querySelector('#note');
const statusField = document.querySelector('#status');
const next = document.querySelector('#next');
const saved = document.querySelector('#saved');

let current = 0;
const notes = loadNotes();

function loadNotes() {
  // The original single-file lab stored notes in exercise order.
  let previous = [];
  try {
    const data = JSON.parse(localStorage.getItem(storageKey));
    if (Array.isArray(data)) previous = data;
  } catch {
    saved.textContent = 'Could not load saved notes. Export before closing.';
  }

  return exercises.map((_, index) => {
    const entry = previous[index];
    if (typeof entry?.text === 'string' && typeof entry.status === 'string') {
      return entry;
    }
    return { text: '', status: 'Not started' };
  });
}

function isComplete(entry) {
  return entry.status === 'Completed' && entry.text.trim() !== '';
}

function updateProgress() {
  const count = notes.filter(isComplete).length;
  progress.value = count;
  document.querySelector('#count').textContent =
    count + ' of ' + notes.length + ' documented';

  buttons.forEach((button, index) => {
    const number = String(index + 1).padStart(2, '0');
    button.dataset.number = isComplete(notes[index]) ? '✓' : number;
  });

  const entry = notes[current];
  const missing = entry.status === 'Completed' && !entry.text.trim();
  document.querySelector('#notice').textContent = missing
    ? 'Enter your observations to count this step.'
    : '';
}

function saveNote() {
  notes[current] = { text: note.value, status: statusField.value };
  updateProgress();

  try {
    localStorage.setItem(storageKey, JSON.stringify(notes));
    saved.textContent = 'Saved locally. Export a copy before closing.';
  } catch {
    saved.textContent = 'Local saving unavailable. Export your notes.';
  }
}

function showExercise(index) {
  exercises[current].hidden = true;
  buttons[current].removeAttribute('aria-current');
  current = index;
  exercises[current].hidden = false;
  buttons[current].setAttribute('aria-current', 'step');

  note.value = notes[current].text;
  statusField.value = notes[current].status;
  next.textContent =
    current === exercises.length - 1 ? 'Export notes' : 'Next exercise →';
  updateProgress();
}

function goTo(index) {
  showExercise(index);
  if (window.matchMedia('(max-width: 820px)').matches) {
    document.querySelector('article').scrollIntoView();
  } else {
    window.scrollTo(0, 0);
  }
}

function exerciseMarkdown(section, index) {
  const entry = notes[index];
  const topic = section.querySelector('.topic').textContent;
  const kind = section.querySelector('.kind').textContent;
  const missing = entry.status === 'Completed' && !entry.text.trim();
  const lines = [
    '## ' + topic + ' | ' + kind,
    '',
    section.querySelector('h2').textContent.trim(),
    '',
    'Status: ' + (missing ? 'Missing notes' : entry.status),
    '',
    entry.text.trim() || 'No observations recorded.',
    '',
  ];

  const headings = section.querySelectorAll('h3');
  if (headings.length) {
    lines.push('### Reference procedure', '');
    for (const heading of headings) {
      const paragraph = heading.nextElementSibling.textContent
        .trim()
        .replace(/\s+/g, ' ');
      lines.push('**' + heading.textContent + '** ' + paragraph, '');
    }
  }

  for (const link of section.querySelectorAll('a')) {
    lines.push('- [' + link.textContent.trim() + '](' + link.href + ')');
  }
  return lines.join('\n');
}

function exportNotes() {
  const markdown = [
    '# ' + document.title,
    'Yahya Mohamed | Exported ' + new Date().toLocaleDateString(),
    'Self-reported observations. Cases 101–103 are fictional. Vendor notes are research only.',
    ...exercises.map(exerciseMarkdown),
  ].join('\n\n');

  const file = new Blob([markdown], { type: 'text/markdown;charset=utf-8' });
  const link = document.createElement('a');
  link.href = URL.createObjectURL(file);
  link.download = 'Support_Lab_Notes.md';
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 5000);
}

const buttons = exercises.map((section, index) => {
  const button = document.createElement('button');
  button.textContent = section.querySelector('.topic').textContent;
  button.addEventListener('click', () => goTo(index));
  nav.append(button);
  return button;
});

note.addEventListener('input', saveNote);
statusField.addEventListener('change', saveNote);
document.querySelector('#export').addEventListener('click', exportNotes);
next.addEventListener('click', () => {
  if (current === exercises.length - 1) exportNotes();
  else goTo(current + 1);
});

progress.max = exercises.length;
showExercise(0);
