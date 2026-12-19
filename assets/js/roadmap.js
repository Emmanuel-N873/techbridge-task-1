const internshipTracks = {
  dataAnalytics: {
    name: 'Data Analytics',
    tasks: [
      { id: 1, title: 'Data Cleaning Basics', day: 1, description: 'Clean a messy dataset using Google Sheets or Excel. Identify and fix duplicate rows, blank cells, inconsistent formatting, and incorrect data types.', difficulty: 'Beginner' },
      { id: 2, title: 'Formulas & Pivot Tables', day: 4, description: 'Use spreadsheet formulas and Pivot Tables to answer questions and extract useful insights from a dataset.', difficulty: 'Beginner' },
      { id: 3, title: 'Data Visualization', day: 8, description: 'Create charts and a simple dashboard that communicate useful insights from a dataset.', difficulty: 'Beginner → Intermediate' },
      { id: 4, title: 'Introduction to SQL', day: 11, description: 'Practice basic SQL queries and use them to answer real-world questions about data.', difficulty: 'Beginner → Intermediate' },
      { id: 5, title: 'SQL Joins & Aggregations', day: 15, description: 'Use JOIN, GROUP BY and aggregate functions such as COUNT, SUM and AVG to analyze information across multiple tables.', difficulty: 'Intermediate' },
      { id: 6, title: 'Lookup Functions & Data Wrangling', day: 19, description: 'Use VLOOKUP or XLOOKUP to combine related datasets and handle data mismatches.', difficulty: 'Intermediate' },
      { id: 7, title: 'Mini Analysis Project', day: 22, description: 'Complete a small end-to-end analysis involving data cleaning, formulas, Pivot Tables, charts and recommendations.', difficulty: 'Intermediate' },
      { id: 8, title: 'Capstone Project', day: 26, description: 'Complete a larger project combining spreadsheet analysis and SQL using at least two related tables.', difficulty: 'Intermediate' }
    ]
  },
  webDevelopment: {
    name: 'Web Development',
    tasks: [
      { id: 1, title: 'Build the TechBridge Homepage', day: 1, description: 'Create the first version of the TechBridge website using HTML and CSS.', difficulty: 'Beginner' },
      { id: 2, title: 'Build the TechBridge Programs Experience', day: 4, description: "Create a Programs experience presenting TechBridge's available learning programs.", difficulty: 'Beginner' },
      { id: 3, title: 'Build the Internship Tasks Experience', day: 8, description: 'Create an interface that presents the TechBridge internship tasks and helps users understand the internship journey.', difficulty: 'Beginner → Intermediate' },
      { id: 4, title: 'Build an Interactive Internship Roadmap', day: 11, description: 'Use JavaScript to allow visitors to switch between the Data Analytics and Web Development internship tracks.', difficulty: 'Beginner → Intermediate' },
      { id: 5, title: 'Build the Intern Registration Experience', day: 15, description: 'Create a professional registration and onboarding interface for TechBridge interns.', difficulty: 'Intermediate' },
      { id: 6, title: 'Build the Task Submission System', day: 19, description: 'Create an interface through which interns can prepare and submit their task work.', difficulty: 'Intermediate' },
      { id: 7, title: 'Build the Intern Dashboard', day: 22, description: 'Create a dashboard where an intern can view their profile, progress, tasks and submissions.', difficulty: 'Intermediate' },
      { id: 8, title: 'Build the Complete TechBridge Internship Platform', day: 26, description: 'Combine the different components created during the internship into a complete TechBridge platform.', difficulty: 'Intermediate' }
    ]
  }
};

const routeLayouts = {
  desktop: {
    path: 'M 110 170 C 185 68 255 72 340 110 C 430 151 535 212 630 165 C 723 119 810 60 880 120 C 956 181 935 358 850 440 C 780 507 663 549 580 520 C 480 485 390 366 300 440 C 220 498 153 585 115 650',
    segments: [
      'M 110 170 C 185 68 255 72 340 110',
      'M 340 110 C 430 151 535 212 630 165',
      'M 630 165 C 723 119 810 60 880 120',
      'M 880 120 C 956 181 935 358 850 440',
      'M 850 440 C 780 507 663 549 580 520',
      'M 580 520 C 480 485 390 366 300 440',
      'M 300 440 C 220 498 153 585 115 650'
    ],
    points: [
      { x: 11, y: 22.4, labelX: 16, labelY: 22.4, side: 'below' },
      { x: 34, y: 14.5, labelX: 34, labelY: 14.5, side: 'left' },
      { x: 63, y: 21.7, labelX: 63, labelY: 21.7, side: 'below' },
      { x: 88, y: 15.8, labelX: 88, labelY: 15.8, side: 'left' },
      { x: 85, y: 57.9, labelX: 85, labelY: 57.9, side: 'left' },
      { x: 58, y: 68.4, labelX: 58, labelY: 68.4, side: 'below' },
      { x: 30, y: 57.9, labelX: 33, labelY: 57.9, side: 'left' },
      { x: 11.5, y: 85.5, labelX: 11.5, labelY: 85.5, side: 'right' }
    ]
  },
  mobile: {
    path: 'M 105 115 C 185 115 215 235 295 285 C 350 340 195 405 105 455 C 20 510 205 570 295 625 C 370 680 195 745 105 795 C 20 850 205 915 295 965 C 375 1020 195 1080 105 1135 C 20 1195 205 1260 295 1305',
    segments: [
      'M 105 115 C 185 115 215 235 295 285',
      'M 295 285 C 350 340 195 405 105 455',
      'M 105 455 C 20 510 205 570 295 625',
      'M 295 625 C 370 680 195 745 105 795',
      'M 105 795 C 20 850 205 915 295 965',
      'M 295 965 C 375 1020 195 1080 105 1135',
      'M 105 1135 C 20 1195 205 1260 295 1305'
    ],
    points: [
      { x: 26.25, y: 8.2, labelX: 43, labelY: 8.2, side: 'right' },
      { x: 73.75, y: 20.4, labelX: 5, labelY: 20.4, side: 'left' },
      { x: 26.25, y: 32.5, labelX: 43, labelY: 32.5, side: 'right' },
      { x: 73.75, y: 44.6, labelX: 5, labelY: 44.6, side: 'left' },
      { x: 26.25, y: 56.8, labelX: 43, labelY: 56.8, side: 'right' },
      { x: 73.75, y: 68.9, labelX: 5, labelY: 68.9, side: 'left' },
      { x: 26.25, y: 81.1, labelX: 43, labelY: 81.1, side: 'right' },
      { x: 73.75, y: 93.2, labelX: 5, labelY: 93.2, side: 'left' }
    ]
  }
};

let selectedTrack = 'webDevelopment';
let selectedTaskId = null;
let detailInvoker = null;
let roadmapObserver = null;
let previewHideTimer = null;
let detailsHideTimer = null;

function makeElement(tagName, className, text) {
  const element = document.createElement(tagName);
  if (className) element.className = className;
  if (text !== undefined) element.textContent = text;
  return element;
}

function makeSvgElement(tagName, attributes = {}) {
  const element = document.createElementNS('http://www.w3.org/2000/svg', tagName);
  Object.entries(attributes).forEach(([name, value]) => element.setAttribute(name, value));
  return element;
}

function renderRouteGraphics() {
  document.querySelectorAll('.roadmap-route-svg').forEach(svg => {
    const layout = routeLayouts[svg.dataset.layout];
    const gradientId = `route-gradient-${svg.dataset.layout}`;
    const defs = makeSvgElement('defs');
    const gradient = makeSvgElement('linearGradient', { id: gradientId, x1: '0%', y1: '0%', x2: '100%', y2: '15%' });
    [
      ['0%', '#438cf8'],
      ['48%', '#54d4f2'],
      ['100%', '#aa8aff']
    ].forEach(([offset, color]) => gradient.append(makeSvgElement('stop', { offset, 'stop-color': color })));
    defs.append(gradient);

    const basePath = makeSvgElement('path', { class: 'roadmap-route', d: layout.path, pathLength: '1', stroke: `url(#${gradientId})` });
    const segmentGroup = makeSvgElement('g', { class: 'roadmap-route-segments' });
    layout.segments.forEach((pathData, index) => {
      segmentGroup.append(makeSvgElement('path', { class: 'roadmap-route-segment', d: pathData, 'data-segment-index': String(index) }));
    });
    svg.replaceChildren(defs, basePath, segmentGroup);
  });
}

function renderRoadmap(tasks) {
  const milestones = document.querySelector('#roadmap-milestones');
  const labels = document.querySelector('#milestone-labels');
  const listItems = document.createDocumentFragment();
  const labelItems = document.createDocumentFragment();

  tasks.forEach((task, index) => {
    const desktopPoint = routeLayouts.desktop.points[index];
    const mobilePoint = routeLayouts.mobile.points[index];
    const item = makeElement('li', 'roadmap-milestone');
    item.dataset.taskId = String(task.id);
    item.style.setProperty('--node-x', `${desktopPoint.x}%`);
    item.style.setProperty('--node-y', `${desktopPoint.y}%`);
    item.style.setProperty('--mobile-node-x', `${mobilePoint.x}%`);
    item.style.setProperty('--mobile-node-y', `${mobilePoint.y}%`);
    item.style.setProperty('--node-order', String(index));

    const button = makeElement('button', `milestone-button${index % 2 ? ' is-violet' : ''}`, String(task.id).padStart(2, '0'));
    button.type = 'button';
    button.dataset.taskId = String(task.id);
    button.setAttribute('aria-label', `Task ${task.id}: ${task.title}. Day ${task.day}. ${task.difficulty}. Open full details.`);
    button.setAttribute('aria-pressed', 'false');
    button.setAttribute('aria-haspopup', 'dialog');
    button.setAttribute('aria-controls', 'task-detail-panel');
    button.setAttribute('aria-describedby', `milestone-label-${task.id} milestone-preview`);

    const label = makeElement('div', 'milestone-label');
    label.id = `milestone-label-${task.id}`;
    label.dataset.taskId = String(task.id);
    label.dataset.side = desktopPoint.side;
    label.dataset.mobileSide = mobilePoint.side;
    label.style.setProperty('--label-x', `${desktopPoint.labelX}%`);
    label.style.setProperty('--label-y', `${desktopPoint.labelY}%`);
    label.style.setProperty('--mobile-label-x', `${mobilePoint.labelX}%`);
    label.style.setProperty('--mobile-label-y', `${mobilePoint.labelY}%`);
    label.append(
      makeElement('span', 'milestone-label-kicker', `TASK ${String(task.id).padStart(2, '0')}`),
      makeElement('strong', 'milestone-label-title', task.title),
      makeElement('span', 'milestone-label-day', `DAY ${String(task.day).padStart(2, '0')}`)
    );
    item.append(button);
    listItems.append(item);
    labelItems.append(label);
  });

  milestones.setAttribute('aria-busy', 'true');
  milestones.replaceChildren(listItems);
  labels.replaceChildren(labelItems);
  milestones.setAttribute('aria-busy', 'false');
  selectedTaskId = null;
  closePreview(true);
  highlightRouteSegment(null);
  observeRoadmapMotion();
}

function updateTrackHeading(trackName) {
  const track = internshipTracks[trackName];
  document.querySelector('#current-track-heading').textContent = track.name;
  document.querySelector('#track-task-count').textContent = String(track.tasks.length);
}

function updateSelectedTrack(trackName) {
  if (!internshipTracks[trackName]) return;
  const panel = document.querySelector('#task-detail-panel');
  const openTaskId = panel && !panel.hidden ? selectedTaskId : null;
  closeTaskDetails(false, true);
  selectedTrack = trackName;
  document.body.dataset.activeTrack = selectedTrack;
  document.querySelectorAll('.track-option').forEach(button => {
    const isSelected = button.dataset.track === selectedTrack;
    button.classList.toggle('is-selected', isSelected);
    button.setAttribute('aria-pressed', String(isSelected));
  });
  updateTrackHeading(selectedTrack);
  renderTrack(selectedTrack);
  if (openTaskId) {
    const updatedTask = getTask(openTaskId);
    const updatedButton = [...document.querySelectorAll('.milestone-button')].find(button => Number(button.dataset.taskId) === openTaskId);
    if (updatedTask && updatedButton) openTaskDetails(updatedTask, updatedButton);
  }
}

function renderTrack(trackName) {
  const track = internshipTracks[trackName];
  if (!track) return;
  renderRoadmap(track.tasks);
  renderDayMarkers(track.tasks);
}

function renderDayMarkers(tasks) {
  const dayList = document.querySelector('#day-track-list');
  const dayItems = document.createDocumentFragment();
  tasks.forEach(task => {
    const dayItem = makeElement('li', '', `Day ${task.day}`);
    dayItem.prepend(makeElement('span'));
    dayItems.append(dayItem);
  });
  dayList.replaceChildren(dayItems);
}

function highlightRouteSegment(taskId) {
  const focusIndex = taskId ? Math.min(taskId - 1, 6) : null;
  document.querySelectorAll('.milestone-label').forEach(label => {
    label.classList.toggle('is-active', Number(label.dataset.taskId) === taskId);
  });
  document.querySelectorAll('.roadmap-route-segment').forEach(segment => {
    const index = Number(segment.dataset.segmentIndex);
    const highlighted = focusIndex !== null && (index === focusIndex || index === focusIndex - 1);
    segment.classList.toggle('is-highlighted', highlighted);
  });
}

function getTask(taskId) {
  return internshipTracks[selectedTrack].tasks.find(task => task.id === taskId);
}

function positionPreview(button) {
  const preview = document.querySelector('#milestone-preview');
  const stage = document.querySelector('#roadmap-stage');
  const stageRect = stage.getBoundingClientRect();
  const nodeRect = button.getBoundingClientRect();
  const previewWidth = 270;
  const previewHeight = 180;
  let left = nodeRect.right - stageRect.left + 16;
  let top = nodeRect.top - stageRect.top - 20;

  if (left + previewWidth > stageRect.width - 10) left = nodeRect.left - stageRect.left - previewWidth - 16;
  left = Math.max(8, Math.min(left, stageRect.width - previewWidth - 8));
  top = Math.max(8, Math.min(top, stageRect.height - previewHeight - 8));
  preview.style.left = `${left}px`;
  preview.style.top = `${top}px`;
}

function showPreview(task, button) {
  if (window.matchMedia('(max-width: 700px)').matches) return;
  window.clearTimeout(previewHideTimer);
  const preview = document.querySelector('#milestone-preview');
  document.querySelector('#preview-task-number').textContent = `TASK ${String(task.id).padStart(2, '0')}`;
  document.querySelector('#preview-task-day').textContent = `DAY ${String(task.day).padStart(2, '0')}`;
  document.querySelector('#preview-task-title').textContent = task.title;
  document.querySelector('#preview-task-description').textContent = task.description;
  document.querySelector('#preview-task-difficulty').textContent = task.difficulty;
  positionPreview(button);
  preview.hidden = false;
  preview.setAttribute('aria-hidden', 'false');
  requestAnimationFrame(() => preview.classList.add('is-visible'));
}

function closePreview(immediate = false) {
  window.clearTimeout(previewHideTimer);
  const preview = document.querySelector('#milestone-preview');
  if (!preview) return;
  preview.classList.remove('is-visible');
  preview.setAttribute('aria-hidden', 'true');
  if (immediate) {
    preview.hidden = true;
    return;
  }
  previewHideTimer = window.setTimeout(() => { preview.hidden = true; }, 180);
}

function openTaskDetails(task, button, moveFocus = false) {
  const panel = document.querySelector('#task-detail-panel');
  window.clearTimeout(detailsHideTimer);
  detailInvoker = button;
  selectedTaskId = task.id;
  document.querySelectorAll('.milestone-button').forEach(node => {
    const isSelected = Number(node.dataset.taskId) === selectedTaskId;
    node.classList.toggle('is-selected', isSelected);
    node.setAttribute('aria-pressed', String(isSelected));
    node.closest('.roadmap-milestone').classList.toggle('is-selected', isSelected);
  });
  document.querySelectorAll('.milestone-label').forEach(label => {
    label.classList.toggle('is-selected', Number(label.dataset.taskId) === selectedTaskId);
  });
  document.querySelector('#detail-task-number').textContent = `TASK ${String(task.id).padStart(2, '0')}`;
  document.querySelector('#detail-track-name').textContent = `INTERNSHIP TRACK · ${internshipTracks[selectedTrack].name.toUpperCase()}`;
  document.querySelector('#detail-task-title').textContent = task.title;
  document.querySelector('#detail-task-day').textContent = `INTRODUCED DAY ${String(task.day).padStart(2, '0')}`;
  document.querySelector('#detail-task-description').textContent = task.description;
  document.querySelector('#detail-task-difficulty').textContent = task.difficulty;
  panel.hidden = false;
  panel.setAttribute('aria-hidden', 'false');
  document.querySelector('#roadmap-workspace').classList.add('has-details');
  requestAnimationFrame(() => {
    panel.classList.add('is-open');
    if (moveFocus) panel.focus({ preventScroll: true });
  });
  highlightRouteSegment(task.id);
  closePreview(true);
}

function closeTaskDetails(returnFocus = true, immediate = false) {
  const panel = document.querySelector('#task-detail-panel');
  if (!panel || panel.hidden) return;
  window.clearTimeout(detailsHideTimer);
  panel.classList.remove('is-open');
  panel.setAttribute('aria-hidden', 'true');
  document.querySelectorAll('.milestone-button').forEach(node => {
    node.classList.remove('is-selected');
    node.setAttribute('aria-pressed', 'false');
    node.closest('.roadmap-milestone').classList.remove('is-selected');
  });
  document.querySelectorAll('.milestone-label').forEach(label => label.classList.remove('is-selected'));
  selectedTaskId = null;
  highlightRouteSegment(null);
  if (immediate) {
    panel.hidden = true;
    document.querySelector('#roadmap-workspace').classList.remove('has-details');
    return;
  }
  detailsHideTimer = window.setTimeout(() => {
    panel.hidden = true;
    document.querySelector('#roadmap-workspace').classList.remove('has-details');
    if (returnFocus && detailInvoker && detailInvoker.isConnected) detailInvoker.focus();
  }, 240);
}

function handleMilestoneEvents(event) {
  const button = event.target.closest('.milestone-button');
  if (!button) return;
  const task = getTask(Number(button.dataset.taskId));
  if (!task) return;
  const item = button.closest('.roadmap-milestone');

  if (event.type === 'pointerenter') {
    if (event.pointerType !== 'touch') {
      highlightRouteSegment(task.id);
      showPreview(task, button);
    }
  } else if (event.type === 'pointerleave') {
    if (item && item.contains(event.relatedTarget)) return;
    if (event.pointerType !== 'touch') {
      if (!selectedTaskId) highlightRouteSegment(null);
      previewHideTimer = window.setTimeout(() => closePreview(), 130);
    }
  } else if (event.type === 'focusin') {
    highlightRouteSegment(task.id);
    showPreview(task, button);
  } else if (event.type === 'focusout') {
    if (!selectedTaskId) highlightRouteSegment(null);
    previewHideTimer = window.setTimeout(() => closePreview(), 130);
  } else if (event.type === 'click') {
    openTaskDetails(task, button, event.detail === 0);
  }

  if (item && event.type === 'pointerenter') window.clearTimeout(previewHideTimer);
}

function observeRoadmapMotion() {
  const stage = document.querySelector('#roadmap-stage');
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (roadmapObserver) roadmapObserver.disconnect();
  const revealNodes = () => requestAnimationFrame(() => {
    document.querySelectorAll('.roadmap-milestone').forEach(item => item.classList.add('is-visible'));
  });
  if (stage.classList.contains('is-visible') || prefersReducedMotion || typeof IntersectionObserver !== 'function') {
    stage.classList.add('is-visible');
    revealNodes();
    return;
  }
  roadmapObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      stage.classList.add('is-visible');
      revealNodes();
      roadmapObserver.unobserve(stage);
    });
  }, { threshold: 0.12 });
  roadmapObserver.observe(stage);
}

function initializeRoadmap() {
  renderRouteGraphics();
  document.querySelectorAll('.track-option').forEach(button => {
    button.addEventListener('click', () => updateSelectedTrack(button.dataset.track));
  });
  const milestones = document.querySelector('#roadmap-milestones');
  ['pointerenter', 'pointerleave', 'focusin', 'focusout', 'click'].forEach(type => {
    milestones.addEventListener(type, handleMilestoneEvents, true);
  });

  const preview = document.querySelector('#milestone-preview');
  preview.addEventListener('pointerenter', () => window.clearTimeout(previewHideTimer));
  preview.addEventListener('pointerleave', () => closePreview());
  document.querySelector('#detail-close').addEventListener('click', () => closeTaskDetails());
  document.addEventListener('pointerdown', event => {
    const panel = document.querySelector('#task-detail-panel');
    if (panel.hidden || panel.contains(event.target) || event.target.closest('.milestone-button') || event.target.closest('.track-option')) return;
    closeTaskDetails(false);
  });
  document.addEventListener('keydown', event => {
    const panel = document.querySelector('#task-detail-panel');
    if (event.key === 'Escape' && !panel.hidden) {
      event.preventDefault();
      closeTaskDetails();
    }
  });

  updateTrackHeading(selectedTrack);
  document.querySelectorAll('.track-option').forEach(button => {
    const isSelected = button.dataset.track === selectedTrack;
    button.classList.toggle('is-selected', isSelected);
    button.setAttribute('aria-pressed', String(isSelected));
  });
  document.body.dataset.activeTrack = selectedTrack;
  renderTrack(selectedTrack);
}

initializeRoadmap();
