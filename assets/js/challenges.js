const challenges = [
  {
    id: 'sales-insights', number: 1, title: 'Sales Performance Analysis', track: 'Data Analytics', difficulty: 'Beginner',
    description: 'Analyze a month of store transactions to find top-selling products, compare regional revenue, and spot changes in sales over time.',
    outcome: 'A clear view of sales performance, supported by a small set of useful metrics and findings.',
    objective: 'Clean a supplied transaction sheet, calculate revenue and order totals, then compare results by product, region, and week.',
    skills: ['Spreadsheet formulas', 'Data cleaning', 'Pivot Tables', 'Chart selection', 'Insight writing'], tools: ['Google Sheets or Excel'], time: '3–4 hours', deliverable: 'A cleaned analysis workbook with a sales summary, two charts, and three evidence-based observations.'
  },
  {
    id: 'customer-segments', number: 2, title: 'Customer Behaviour Analysis', track: 'Data Analytics', category: 'Customer Insights', difficulty: 'Intermediate',
    description: 'Use customer order history to compare purchase frequency, average spend, and product preferences across customer groups.',
    outcome: 'A behaviour profile that shows which customer groups are most active and where engagement could improve.',
    objective: 'Prepare linked customer and order tables, calculate simple frequency and spend measures, and compare the results by segment.',
    skills: ['Data cleaning', 'Lookup functions or joins', 'Pivot Tables', 'Segmentation', 'Careful interpretation'], tools: ['Google Sheets or Excel', 'SQL optional'], time: '4–6 hours', deliverable: 'A segment summary with a comparison chart and two recommendations tied to the data.'
  },
  {
    id: 'expense-review', number: 3, title: 'Business Expense Analysis', track: 'Data Analytics', difficulty: 'Beginner',
    description: 'Review a small business expense ledger, organize transactions into consistent categories, and compare actual spending with a monthly budget.',
    outcome: 'A practical expense summary that highlights the largest categories and any budget differences that need review.',
    objective: 'Check the ledger for missing or duplicate entries, standardize category names, calculate totals, and compare actual costs with budget amounts.',
    skills: ['Spreadsheet formulas', 'Data validation', 'Categorization', 'Variance calculations', 'Basic visualization'], tools: ['Google Sheets or Excel'], time: '3–4 hours', deliverable: 'A tidy expense workbook with category totals, a budget-versus-actual chart, and a short variance note.'
  },
  {
    id: 'employee-dashboard', number: 4, title: 'Employee Performance Dashboard', track: 'Data Analytics', category: 'People Analytics', difficulty: 'Advanced',
    description: 'Build a dashboard from anonymized team data showing workload, attendance, and progress against agreed performance goals across departments.',
    outcome: 'A management-ready dashboard that makes team-level trends visible while avoiding unsupported conclusions about individuals.',
    objective: 'Validate the supplied records, define clear aggregate measures, compare departments and reporting periods, and document what the data can and cannot show.',
    skills: ['Data preparation', 'KPI definition', 'Pivot Tables', 'Dashboard design', 'Responsible data interpretation'], tools: ['Google Sheets or Excel', 'Power BI optional'], time: '6–8 hours', deliverable: 'A filterable team-level dashboard with at least four measures, a trends view, and a short interpretation note.'
  },
  {
    id: 'business-landing', number: 5, title: 'Business Landing Page', track: 'Web Development', category: 'Business Websites', difficulty: 'Beginner',
    description: 'Create a landing page for a local service business that explains what it offers, who it serves, and how a prospective customer can make an enquiry.',
    outcome: 'A responsive, easy-to-scan page that gives visitors enough information to take the next step.',
    objective: 'Plan a simple page hierarchy, write concise service content, and build the layout with accessible navigation and a visible enquiry action.',
    skills: ['Semantic HTML', 'CSS layout', 'Responsive design', 'Accessible links and buttons', 'Content hierarchy'], tools: ['HTML5', 'CSS3'], time: '4–5 hours', deliverable: 'A deployed business landing page with service details, contact information, and a working enquiry link.'
  },
  {
    id: 'portfolio-page', number: 6, title: 'Personal Portfolio Website', track: 'Web Development', category: 'Portfolio', difficulty: 'Beginner',
    description: 'Build a personal portfolio that introduces you, highlights your skills, and presents selected learning projects with links to view the work.',
    outcome: 'A mobile-friendly portfolio that helps a reviewer quickly understand your interests and see what you have built.',
    objective: 'Create a consistent page structure for your introduction, skills, project summaries, and contact details, then check the layout at phone and desktop widths.',
    skills: ['HTML structure', 'CSS typography', 'Flexbox or Grid', 'Responsive design', 'Link usability'], tools: ['HTML5', 'CSS3'], time: '4–6 hours', deliverable: 'A published portfolio with an introduction, skills section, at least two project entries, and working project or contact links.'
  },
  {
    id: 'task-manager', number: 7, title: 'Interactive Task Manager', track: 'Web Development', category: 'Productivity', difficulty: 'Intermediate',
    description: 'Build a small task manager that lets an intern add tasks, mark work complete, edit details, and remove items as a project list changes.',
    outcome: 'A responsive task board that provides clear feedback as users manage their work.',
    objective: 'Represent tasks as JavaScript data, render them in the page, respond to user actions, and save the list in local storage so it remains after a reload.',
    skills: ['DOM manipulation', 'Event listeners', 'Arrays and objects', 'Form handling', 'Local storage', 'Accessibility'], tools: ['HTML5', 'CSS3', 'JavaScript'], time: '6–8 hours', deliverable: 'A working task manager with add, edit, complete, delete, empty-state, and persistent-storage behavior.'
  },
  {
    id: 'ecommerce-interface', number: 8, title: 'E-commerce Product Interface', track: 'Web Development', category: 'E-commerce', difficulty: 'Advanced',
    description: 'Design a product page for an online shop with product imagery, variant selection, pricing, stock information, and a clear add-to-cart interaction.',
    outcome: 'A polished product interface that adapts to mobile and desktop and responds clearly to product selections.',
    objective: 'Structure product information for scanning, build a responsive layout, and use JavaScript to update selected options and cart feedback.',
    skills: ['Responsive interface design', 'CSS layout', 'JavaScript state', 'Form controls', 'Accessible interaction states'], tools: ['HTML5', 'CSS3', 'JavaScript'], time: '8–10 hours', deliverable: 'A responsive product page with selectable options, quantity controls, validation, and an interactive cart confirmation.'
  }
];

const challengeGrid = document.querySelector('#challenge-grid');
const trackFilter = document.querySelector('#track-filter');
const difficultyFilter = document.querySelector('#difficulty-filter');
const categoryFilter = document.querySelector('#category-filter');
const sortFilter = document.querySelector('#sort-filter');
const searchInput = document.querySelector('#challenge-search');
const resultCount = document.querySelector('#challenge-result-count');
const emptyMessage = document.querySelector('#challenge-empty');
const filterForm = document.querySelector('.challenge-filters');
const challengeModal = document.querySelector('#challenge-modal');
const challengeDialog = challengeModal.querySelector('.challenge-dialog');
const modalCloseButton = document.querySelector('#challenge-modal-close');
const challengeProgressCount = document.querySelector('#challenge-progress-count');
const challengeProgressbar = document.querySelector('#challenge-progressbar');
const challengeProgressFill = document.querySelector('#challenge-progress-fill');
const completionStorageKey = 'techbridge-challenge-completions';
const difficultyRank = { Beginner: 1, Intermediate: 2, Advanced: 3 };
let completedChallenges = loadCompletedChallenges();
let modalInvoker = null;
let previousBodyOverflow = '';
let backgroundInertState = [];

function createTextElement(tag, className, text) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  element.textContent = text;
  return element;
}

function createChallengeCard(challenge) {
  const card = document.createElement('article');
  card.className = 'challenge-card';
  card.dataset.challengeId = challenge.id;
  card.dataset.track = challenge.track;
  if (challenge.category) card.dataset.category = challenge.category;
  const isComplete = completedChallenges.has(challenge.id);
  card.classList.toggle('is-complete', isComplete);
  card.setAttribute('aria-labelledby', `challenge-title-${challenge.id}`);

  const top = document.createElement('div');
  top.className = 'challenge-card-top';
  top.append(createTextElement('span', 'challenge-index', `CHALLENGE ${String(challenge.number).padStart(2, '0')}`));
  top.append(createTextElement('span', 'challenge-track', challenge.track));
  const difficulty = createTextElement('span', 'challenge-difficulty', challenge.difficulty);
  difficulty.dataset.level = challenge.difficulty;
  top.append(difficulty);
  card.append(top);
  if (challenge.category) card.append(createTextElement('span', 'challenge-category', challenge.category));

  card.append(createTextElement('h3', '', challenge.title));
  card.querySelector('h3').id = `challenge-title-${challenge.id}`;
  card.append(createTextElement('p', 'challenge-card-description', challenge.description));

  const outcome = document.createElement('div');
  outcome.className = 'challenge-outcome';
  outcome.append(createTextElement('strong', '', 'Expected outcome'));
  outcome.append(createTextElement('p', '', challenge.outcome));
  card.append(outcome);

  const footer = document.createElement('div');
  footer.className = 'challenge-card-footer';
  const button = createTextElement('button', 'challenge-view', 'View challenge');
  button.type = 'button';
  button.setAttribute('aria-expanded', 'false');
  button.setAttribute('aria-haspopup', 'dialog');
  button.setAttribute('aria-controls', 'challenge-modal');
  button.dataset.challengeId = challenge.id;
  const completeButton = createTextElement('button', 'challenge-complete', isComplete ? 'Completed' : 'Mark complete');
  completeButton.type = 'button';
  completeButton.setAttribute('aria-pressed', String(isComplete));
  completeButton.setAttribute('aria-label', `${isComplete ? 'Mark incomplete' : 'Mark complete'}: ${challenge.title}`);
  completeButton.dataset.challengeId = challenge.id;
  footer.append(completeButton);
  footer.append(button);
  card.append(footer);
  return card;
}

function getVisibleChallenges() {
  const selectedTrack = trackFilter.value;
  const selectedDifficulty = difficultyFilter.value;
  const selectedCategory = categoryFilter.value;
  const searchTerm = searchInput.value.trim().toLocaleLowerCase();
  const visible = challenges.filter(challenge => {
    const trackMatches = selectedTrack === 'all' || challenge.track === selectedTrack;
    const difficultyMatches = selectedDifficulty === 'all' || challenge.difficulty === selectedDifficulty;
    const categoryMatches = selectedCategory === 'all' || challenge.category === selectedCategory;
    const searchMatches = challenge.title.toLocaleLowerCase().includes(searchTerm);
    return trackMatches && difficultyMatches && categoryMatches && searchMatches;
  });
  if (sortFilter.value === 'difficulty-asc') visible.sort((a, b) => difficultyRank[a.difficulty] - difficultyRank[b.difficulty] || a.number - b.number);
  if (sortFilter.value === 'difficulty-desc') visible.sort((a, b) => difficultyRank[b.difficulty] - difficultyRank[a.difficulty] || a.number - b.number);
  return visible;
}

function loadCompletedChallenges() {
  try {
    const saved = JSON.parse(window.localStorage.getItem(completionStorageKey) || '[]');
    return new Set(Array.isArray(saved) ? saved.filter(id => challenges.some(challenge => challenge.id === id)) : []);
  } catch {
    return new Set();
  }
}

function saveCompletedChallenges() {
  try { window.localStorage.setItem(completionStorageKey, JSON.stringify([...completedChallenges])); } catch { /* Storage may be unavailable. */ }
}

function updateProgress() {
  const count = completedChallenges.size;
  const percentage = challenges.length ? (count / challenges.length) * 100 : 0;
  challengeProgressCount.textContent = `${count} of ${challenges.length} complete`;
  challengeProgressbar.setAttribute('aria-valuemax', String(challenges.length));
  challengeProgressbar.setAttribute('aria-valuenow', String(count));
  challengeProgressFill.style.width = `${percentage}%`;
}

function renderChallenges() {
  const visibleChallenges = getVisibleChallenges();
  const cards = visibleChallenges.map(createChallengeCard);
  challengeGrid.replaceChildren(...cards);
  const count = visibleChallenges.length;
  resultCount.textContent = `Showing ${count} of ${challenges.length} challenges`;
  emptyMessage.hidden = count !== 0;
  challengeGrid.hidden = count === 0;
}

function openChallengeModal(challenge, button) {
  if (!challenge) return;
  modalInvoker = button;
  button.setAttribute('aria-expanded', 'true');

  document.querySelector('#modal-title').textContent = challenge.title;
  document.querySelector('#modal-track').textContent = `Challenge ${String(challenge.number).padStart(2, '0')} · ${challenge.track}`;
  const modalDifficulty = document.querySelector('#modal-difficulty');
  modalDifficulty.textContent = challenge.difficulty;
  modalDifficulty.dataset.level = challenge.difficulty;
  document.querySelector('#modal-overview').textContent = challenge.description;
  document.querySelector('#modal-objective').textContent = challenge.objective;
  document.querySelector('#modal-deliverable').textContent = challenge.deliverable;
  document.querySelector('#modal-time').textContent = challenge.time;
  document.querySelector('#modal-outcome').textContent = challenge.outcome;
  document.querySelector('#modal-skills').replaceChildren(...challenge.skills.map(skill => createTextElement('li', '', skill)));
  document.querySelector('#modal-tools').replaceChildren(...challenge.tools.map(tool => createTextElement('li', '', tool)));

  previousBodyOverflow = document.body.style.overflow;
  document.body.style.overflow = 'hidden';
  backgroundInertState = Array.from(document.body.children)
    .filter(element => element !== challengeModal)
    .map(element => ({ element, wasInert: element.inert }));
  backgroundInertState.forEach(({ element }) => { element.inert = true; });
  challengeModal.hidden = false;
  modalCloseButton.focus();
}

function closeChallengeModal() {
  if (challengeModal.hidden) return;
  challengeModal.hidden = true;
  document.body.style.overflow = previousBodyOverflow;
  backgroundInertState.forEach(({ element, wasInert }) => { element.inert = wasInert; });
  backgroundInertState = [];
  if (modalInvoker?.isConnected) {
    modalInvoker.setAttribute('aria-expanded', 'false');
    modalInvoker.focus();
  }
  modalInvoker = null;
}

function handleChallengeAction(event) {
  const completeButton = event.target.closest('.challenge-complete');
  if (completeButton) {
    const challengeId = completeButton.dataset.challengeId;
    if (completedChallenges.has(challengeId)) completedChallenges.delete(challengeId);
    else completedChallenges.add(challengeId);
    saveCompletedChallenges();
    renderChallenges();
    updateProgress();
    return;
  }
  const button = event.target.closest('.challenge-view');
  if (!button) return;
  const challenge = challenges.find(item => item.id === button.dataset.challengeId);
  openChallengeModal(challenge, button);
}

function handleModalKeydown(event) {
  if (challengeModal.hidden) return;
  if (event.key === 'Escape') {
    event.preventDefault();
    closeChallengeModal();
    return;
  }
  if (event.key !== 'Tab') return;

  const focusable = [...challengeDialog.querySelectorAll('button:not([disabled]), a[href], input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])')];
  if (!focusable.length) {
    event.preventDefault();
    challengeDialog.focus();
    return;
  }
  const first = focusable[0];
  const last = focusable[focusable.length - 1];
  if (event.shiftKey && (document.activeElement === first || document.activeElement === challengeDialog)) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && (document.activeElement === last || document.activeElement === challengeDialog)) {
    event.preventDefault();
    first.focus();
  }
}

function handleTrackOverviewAction(event) {
  const button = event.target.closest('[data-track-select]');
  if (!button) return;
  trackFilter.value = button.dataset.trackSelect;
  renderChallenges();
  document.querySelector('#challenge-browser').scrollIntoView({ block: 'start' });
}

searchInput.addEventListener('input', renderChallenges);
trackFilter.addEventListener('change', renderChallenges);
difficultyFilter.addEventListener('change', renderChallenges);
categoryFilter.addEventListener('change', renderChallenges);
sortFilter.addEventListener('change', renderChallenges);
filterForm.addEventListener('submit', event => event.preventDefault());
filterForm.addEventListener('reset', () => window.setTimeout(renderChallenges, 0));
challengeGrid.addEventListener('click', handleChallengeAction);
document.querySelector('.challenge-track-overview').addEventListener('click', handleTrackOverviewAction);
challengeModal.addEventListener('click', event => {
  if (event.target === challengeModal || event.target.hasAttribute('data-modal-dismiss')) closeChallengeModal();
});
modalCloseButton.addEventListener('click', closeChallengeModal);
document.addEventListener('keydown', handleModalKeydown);
Array.from(new Set(challenges.map(challenge => challenge.category).filter(Boolean)))
  .sort((a, b) => a.localeCompare(b))
  .forEach(category => {
    const option = createTextElement('option', '', category);
    option.value = category;
    categoryFilter.append(option);
  });
document.querySelector('#challenge-total-count').textContent = String(challenges.length).padStart(2, '0');
updateProgress();
renderChallenges();
