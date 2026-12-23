(() => {
  'use strict';

  const TASK_STORAGE_KEY = 'techbridge-dashboard-task-statuses-v1';
  const CELEBRATION_KEY = 'techbridge-dashboard-completion-celebrated';
  const ACTIVITY_STORAGE_KEY = 'techbridge-dashboard-activity-log-v1';
  const INTERNSHIP_START_KEY = 'techbridge-dashboard-internship-start-v1';
  const validStatuses = new Set(['completed', 'in-progress', 'not-started']);
  const validActivityTypes = new Set(['task_started', 'task_completed', 'challenge_explored', 'technology_explored', 'task_details_viewed']);
  const tasks = [
    { id:'task-01', taskNumber:1, day:1, title:'Build the TechBridge Homepage', description:'Create the first version of the TechBridge website using HTML and CSS.', detailedDescription:'TechBridge needs a professional online presence that introduces the organization to potential interns and learners. Build a responsive homepage so visitors can understand what TechBridge does, what it offers, and how to connect.', learningObjectives:['Structure a page with semantic HTML','Apply CSS layout, typography and responsive design','Present clear organization, program and internship information'], status:'completed', taskLink:'tasks.html#task-title-01' },
    { id:'task-02', taskNumber:2, day:4, title:'Build the TechBridge Programs Experience', description:"Create a Programs experience that presents TechBridge's available learning programs.", detailedDescription:'TechBridge offers Data Analytics and Web Development learning programs. Create a dedicated Programs experience that presents these learning pathways professionally and helps visitors distinguish between them.', learningObjectives:['Organize information into a clear page hierarchy','Present two learning pathways distinctly','Use reusable patterns and responsive styling'], status:'completed', taskLink:'tasks.html#task-title-02' },
    { id:'task-03', taskNumber:3, day:8, title:'Build the Internship Tasks Experience', description:'Create an interface that presents the TechBridge internship tasks and helps users understand the internship journey.', detailedDescription:'TechBridge runs a structured 30-day internship with eight practical tasks. Present the journey and give interns a clear place to review what they are expected to build, when tasks are introduced and how the assignments progress.', learningObjectives:['Build a structured task roadmap','Communicate assignment descriptions and progression clearly','Create accessible, responsive task information'], status:'completed', taskLink:'tasks.html#task-title-03' },
    { id:'task-04', taskNumber:4, day:11, title:'Build an Interactive Task Tracker', description:'Use JavaScript to make the internship task experience interactive and allow progress to be tracked.', detailedDescription:'Transform the task experience into an interactive tracker so interns can manage and monitor their progress across the eight assignments rather than relying on a static task list.', learningObjectives:['Use JavaScript data structures and event handling','Update task and progress information dynamically','Allow task status to be changed and reviewed'], status:'completed', taskLink:'tasks.html#task-title-04' },
    { id:'task-05', taskNumber:5, day:15, title:'Build the Intern Registration Experience', description:'Create a professional registration and onboarding interface for TechBridge interns.', detailedDescription:'Create a user-friendly registration interface that collects relevant intern information, guides participants through onboarding and validates submitted form data.', learningObjectives:['Build accessible HTML forms and labels','Validate input and provide clear feedback','Design a professional responsive onboarding flow'], status:'completed', taskLink:'tasks.html#task-title-05' },
    { id:'task-06', taskNumber:6, day:19, title:'Build the Task Submission System', description:'Create an interface through which interns can prepare and submit their task work.', detailedDescription:'Build a professional task submission interface that helps interns identify an assignment, provide project information and confirm a submission. Keep any local-only demonstration clearly distinct from a real backend submission service.', learningObjectives:['Collect and validate task submission details','Guide users through a clear submission flow','Provide understandable submission feedback'], status:'in-progress', taskLink:'tasks.html#task-title-06' },
    { id:'task-07', taskNumber:7, day:22, title:'Build the Intern Dashboard', description:'Create a dashboard where an intern can view their profile, progress, tasks, and submissions.', detailedDescription:'Develop a professional dashboard that brings together an intern profile, task progress, tasks and submissions in one organized interface. Use demonstration information where needed rather than presenting fictional people as real TechBridge records.', learningObjectives:['Organize profile and internship information','Render task and progress data in a dashboard','Build reusable, responsive dashboard components'], status:'not-started', taskLink:'tasks.html#task-title-07' },
    { id:'task-08', taskNumber:8, day:26, title:'Build the Complete TechBridge Internship Platform', description:'Combine the different components created during the internship into a complete TechBridge platform.', detailedDescription:'Bring together the homepage, Programs experience, Internship Tasks roadmap, Task Tracker, Intern Registration, Task Submission System and Intern Dashboard so they work as one coherent TechBridge platform.', learningObjectives:['Integrate the internship project components','Check navigation, responsive behaviour and consistency','Debug the complete experience and prepare it for deployment'], status:'not-started', taskLink:'tasks.html#task-title-08' }
  ];

  const taskList = document.querySelector('#task-list');
  const emptyState = document.querySelector('#task-empty');
  const searchInput = document.querySelector('#task-search');
  const modal = document.querySelector('#task-modal');
  const toastRegion = document.querySelector('#toast-region');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let activeFilter = 'all';
  let selectedTaskId = null;
  let lastFocusedElement = null;
  let modalCloseTimer = 0;
  let celebrationShownThisSession = false;
  let hasRenderedTasks = false;
  let primaryCurrentTaskId = 'task-06';
  let activityLog = [];
  let activeTooltipCell = null;
  let pinnedTooltipCell = null;
  let hasRenderedHeatmap = false;
  const recentActivityEvents = new Map();
  const numberAnimations = new WeakMap();

  function animateNumber(element, target, decimals = 0) {
    const previousFrame = numberAnimations.get(element);
    if (previousFrame) window.cancelAnimationFrame(previousFrame);
    const from = Number(element.dataset.animatedValue ?? element.textContent) || 0;
    element.dataset.animatedValue = String(target);
    if (reducedMotion || from === target) {
      element.textContent = target.toFixed(decimals).replace(/\.0$/, '');
      return;
    }
    const started = performance.now();
    const duration = 380;
    const draw = now => {
      const progress = Math.min(1, (now - started) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      element.textContent = (from + (target - from) * eased).toFixed(decimals).replace(/\.0$/, '');
      if (progress < 1) numberAnimations.set(element, window.requestAnimationFrame(draw));
      else numberAnimations.delete(element);
    };
    numberAnimations.set(element, window.requestAnimationFrame(draw));
  }

  function loadStatuses() {
    try {
      const stored = JSON.parse(window.localStorage.getItem(TASK_STORAGE_KEY) || 'null');
      const statusRecords = Array.isArray(stored) ? stored : stored && Array.isArray(stored.statuses) ? stored.statuses : null;
      if (!statusRecords) return;
      const byId = new Map(statusRecords.filter(item => item && typeof item.id === 'string' && validStatuses.has(item.status)).map(item => [item.id, item.status]));
      tasks.forEach(task => { if (byId.has(task.id)) task.status = byId.get(task.id); });
      const inProgress = tasks.filter(task => task.status === 'in-progress');
      const savedPrimary = !Array.isArray(stored) ? tasks.find(task => task.id === stored.primaryCurrentTaskId && task.status === 'in-progress') : null;
      if (savedPrimary) primaryCurrentTaskId = savedPrimary.id;
      else if (inProgress.length === 1) primaryCurrentTaskId = inProgress[0].id;
      else if (!inProgress.some(task => task.id === primaryCurrentTaskId)) primaryCurrentTaskId = null;
    } catch { /* Invalid or unavailable storage leaves the defined starting progress intact. */ }
  }

  function saveStatuses() {
    try {
      window.localStorage.setItem(TASK_STORAGE_KEY, JSON.stringify({
        primaryCurrentTaskId,
        statuses:tasks.map(({ id, status }) => ({ id, status }))
      }));
    }
    catch { showToast('Progress could not be saved in this browser.', 'info'); }
  }

  function getCurrentTask() {
    const inProgress = tasks.filter(task => task.status === 'in-progress');
    if (primaryCurrentTaskId) {
      const primary = inProgress.find(task => task.id === primaryCurrentTaskId);
      if (primary) return primary;
    }
    if (inProgress.length === 1) {
      primaryCurrentTaskId = inProgress[0].id;
      return inProgress[0];
    }
    // Multiple active tasks require an explicit primary; do not choose arbitrarily.
    primaryCurrentTaskId = null;
    return null;
  }

  function getStats() {
    const completed = tasks.filter(task => task.status === 'completed').length;
    const inProgress = tasks.filter(task => task.status === 'in-progress').length;
    const notStarted = tasks.filter(task => task.status === 'not-started').length;
    const total = tasks.length;
    return { total, completed, inProgress, notStarted, remaining:inProgress + notStarted, percentage:total ? completed / total * 100 : 0 };
  }

  function localDateKey(date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  }

  function parseDateInput(value) {
    const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
    if (!match) return null;
    const date = new Date(Number(match[1]), Number(match[2]) - 1, Number(match[3]));
    return date.getFullYear() === Number(match[1]) && date.getMonth() === Number(match[2]) - 1 && date.getDate() === Number(match[3]) ? date : null;
  }

  function calendarDayDifference(later, earlier) {
    const laterUtc = Date.UTC(later.getFullYear(), later.getMonth(), later.getDate());
    const earlierUtc = Date.UTC(earlier.getFullYear(), earlier.getMonth(), earlier.getDate());
    return Math.round((laterUtc - earlierUtc) / 86400000);
  }

  function formatCalendarDate(date) {
    return new Intl.DateTimeFormat(undefined, { year:'numeric', month:'short', day:'numeric' }).format(date);
  }

  function updateInternshipCountdown() {
    const input = document.querySelector('#internship-start-date');
    const days = document.querySelector('#countdown-days');
    const unit = document.querySelector('#countdown-unit');
    const heading = document.querySelector('#countdown-heading');
    const message = document.querySelector('#countdown-message');
    const fill = document.querySelector('#countdown-fill');
    const progress = document.querySelector('.countdown-track');
    const clearButton = document.querySelector('#clear-internship-date');
    const start = parseDateInput(input.value);
    clearButton.hidden = !start;

    if (!start) {
      heading.textContent = 'Set your internship start date';
      message.textContent = 'Choose the programme start date to see your remaining days. No date has been assumed.';
      days.textContent = '--';
      unit.textContent = 'days left';
      fill.style.width = '0%';
      progress.setAttribute('aria-valuenow', '0');
      progress.setAttribute('aria-valuetext', 'Choose a programme start date');
      return;
    }

    const today = new Date();
    const elapsed = calendarDayDifference(today, start);
    if (elapsed < 0) {
      const untilStart = Math.abs(elapsed);
      heading.textContent = untilStart === 1 ? 'Your internship starts tomorrow' : `Your internship starts in ${untilStart} days`;
      message.textContent = `Programme start date: ${formatCalendarDate(start)}.`;
      days.textContent = String(untilStart);
      unit.textContent = untilStart === 1 ? 'day until start' : 'days until start';
      fill.style.width = '0%';
      progress.setAttribute('aria-valuenow', '0');
      progress.setAttribute('aria-valuetext', `Starts in ${untilStart} ${untilStart === 1 ? 'day' : 'days'}`);
      return;
    }

    const complete = elapsed >= 30;
    const daysLeft = Math.max(0, 30 - elapsed);
    const elapsedDays = Math.min(elapsed, 30);
    heading.textContent = complete ? 'Your 30-day programme is complete' : `Day ${Math.min(elapsed + 1, 30)} of 30`;
    message.textContent = complete
      ? `Started ${formatCalendarDate(start)} · 30-day programme complete.`
      : `Started ${formatCalendarDate(start)} · ${daysLeft} ${daysLeft === 1 ? 'day' : 'days'} remaining.`;
    days.textContent = String(daysLeft);
    unit.textContent = daysLeft === 1 ? 'day left' : 'days left';
    fill.style.width = `${elapsedDays / 30 * 100}%`;
    progress.setAttribute('aria-valuenow', String(elapsedDays));
    progress.setAttribute('aria-valuetext', complete ? '30-day programme complete' : `${elapsedDays} of 30 days elapsed`);
  }

  function initInternshipCountdown() {
    const input = document.querySelector('#internship-start-date');
    const clearButton = document.querySelector('#clear-internship-date');
    try {
      const stored = window.localStorage.getItem(INTERNSHIP_START_KEY);
      if (stored && parseDateInput(stored)) input.value = stored;
      else if (stored) window.localStorage.removeItem(INTERNSHIP_START_KEY);
    } catch { /* The countdown can still be used for the current page session. */ }
    updateInternshipCountdown();
    input.addEventListener('change', () => {
      if (!input.value) {
        try { window.localStorage.removeItem(INTERNSHIP_START_KEY); } catch { /* Keep the cleared state in this session. */ }
        updateInternshipCountdown();
        return;
      }
      if (!parseDateInput(input.value)) {
        input.setCustomValidity('Choose a valid calendar date.');
        input.reportValidity();
        return;
      }
      input.setCustomValidity('');
      try { window.localStorage.setItem(INTERNSHIP_START_KEY, input.value); }
      catch { showToast('The start date could not be saved in this browser.', 'info'); }
      updateInternshipCountdown();
    });
    clearButton.addEventListener('click', () => {
      input.value = '';
      input.setCustomValidity('');
      try { window.localStorage.removeItem(INTERNSHIP_START_KEY); } catch { /* Keep the cleared state in this session. */ }
      updateInternshipCountdown();
      input.focus();
    });
    window.addEventListener('focus', updateInternshipCountdown);
    document.addEventListener('visibilitychange', () => { if (!document.hidden) updateInternshipCountdown(); });
  }

  function loadActivityLog() {
    try {
      const stored = JSON.parse(window.localStorage.getItem(ACTIVITY_STORAGE_KEY) || '[]');
      if (!Array.isArray(stored)) return;
      const seenIds = new Set();
      activityLog = stored.filter(item => {
        if (!item || typeof item.id !== 'string' || seenIds.has(item.id) || !validActivityTypes.has(item.type)) return false;
        if (typeof item.date !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(item.date) || localDateKey(new Date(`${item.date}T00:00:00`)) !== item.date) return false;
        if (typeof item.timestamp !== 'string' || Number.isNaN(Date.parse(item.timestamp))) return false;
        seenIds.add(item.id);
        return true;
      }).map(item => ({
        id:item.id,
        type:item.type,
        date:item.date,
        timestamp:item.timestamp,
        referenceId:typeof item.referenceId === 'string' ? item.referenceId : ''
      }));
    } catch { activityLog = []; }
  }

  function recordActivity(type, referenceId = '') {
    if (!validActivityTypes.has(type)) return;
    const timestamp = new Date();
    const date = localDateKey(timestamp);
    const dedupeKey = `${type}:${referenceId}:${date}`;
    const lastTime = recentActivityEvents.get(dedupeKey) || 0;
    if (timestamp.getTime() - lastTime < 1200) return;
    recentActivityEvents.set(dedupeKey, timestamp.getTime());
    const eventId = window.crypto?.randomUUID?.() || `${date}-${timestamp.getTime()}-${Math.random().toString(36).slice(2, 9)}`;
    activityLog.push({ id:eventId, type, date, timestamp:timestamp.toISOString(), referenceId });
    try { window.localStorage.setItem(ACTIVITY_STORAGE_KEY, JSON.stringify(activityLog)); }
    catch { showToast('This activity could not be saved in browser storage.', 'info'); }
    renderActivityHeatmap();
    if (type === 'task_started') updateCurrentTask();
  }

  function groupActivitiesByDate() {
    const grouped = new Map();
    activityLog.forEach(activity => {
      if (!grouped.has(activity.date)) grouped.set(activity.date, []);
      grouped.get(activity.date).push(activity);
    });
    return grouped;
  }

  function getCurrentStreak(activeDates) {
    const cursor = new Date();
    cursor.setHours(0, 0, 0, 0);
    if (!activeDates.has(localDateKey(cursor))) cursor.setDate(cursor.getDate() - 1);
    let streak = 0;
    while (activeDates.has(localDateKey(cursor))) {
      streak += 1;
      cursor.setDate(cursor.getDate() - 1);
    }
    return streak;
  }

  function getActivityDescription(activity) {
    const task = tasks.find(item => item.id === activity.referenceId);
    const technologyNames = { next:'Next.js', vue:'Vue.js', angular:'Angular', backend:'Backend development' };
    if (activity.type === 'task_started') return task ? `Started Task ${task.taskNumber}: ${task.title}` : 'Started a task';
    if (activity.type === 'task_completed') return task ? `Completed Task ${task.taskNumber}: ${task.title}` : 'Completed a task';
    if (activity.type === 'task_details_viewed') return task ? `Viewed Task ${task.taskNumber}: ${task.title}` : 'Viewed task details';
    if (activity.type === 'technology_explored') return `Explored ${technologyNames[activity.referenceId] || activity.referenceId || 'a technology'}`;
    return 'Explored the Challenge Hub';
  }

  function getIntensity(activityCount) {
    if (activityCount === 0) return 0;
    if (activityCount === 1) return 1;
    if (activityCount <= 3) return 2;
    return 3;
  }

  function renderActivityHeatmap() {
    const grid = document.querySelector('#heatmap-grid');
    const monthLabels = document.querySelector('#heatmap-months');
    if (!grid || !monthLabels) return;
    hideHeatmapTooltip();
    const grouped = groupActivitiesByDate();
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const start = new Date(today);
    start.setDate(today.getDate() - today.getDay() - (11 * 7));
    const dates = Array.from({ length:84 }, (_, index) => {
      const date = new Date(start);
      date.setDate(start.getDate() + index);
      return date;
    });
    const visibleStartKey = localDateKey(start);
    const visibleActivities = activityLog.filter(activity => activity.date >= visibleStartKey && activity.date <= localDateKey(today));
    const activeDates = new Set(visibleActivities.map(activity => activity.date));
    const months = [];
    for (let week = 0; week < 12; week += 1) {
      const weekStart = dates[week * 7];
      const previousWeek = week > 0 ? dates[(week - 1) * 7] : null;
      if (!previousWeek || weekStart.getMonth() !== previousWeek.getMonth()) {
        months.push({ week, label:new Intl.DateTimeFormat(undefined, { month:'short' }).format(weekStart) });
      }
    }
    monthLabels.innerHTML = months.map(month => `<span style="grid-column:${month.week + 1}">${month.label}</span>`).join('');
    const stagger = !hasRenderedHeatmap && !reducedMotion;
    grid.innerHTML = Array.from({ length:12 }, (_, weekIndex) => {
      const weekDates = dates.slice(weekIndex * 7, weekIndex * 7 + 7);
      const weekLabel = new Intl.DateTimeFormat(undefined, { month:'short', day:'numeric' }).format(weekDates[0]);
      const cells = weekDates.map((date, dayIndex) => {
        const dateKey = localDateKey(date);
        if (date > today) return '<span class="heatmap-cell heatmap-future" aria-hidden="true"></span>';
        const dayActivities = grouped.get(dateKey) || [];
        const intensity = getIntensity(dayActivities.length);
        const dateLabel = new Intl.DateTimeFormat(undefined, { weekday:'long', year:'numeric', month:'long', day:'numeric' }).format(date);
        const ariaLabel = `${dateLabel}: ${dayActivities.length} ${dayActivities.length === 1 ? 'activity' : 'activities'}`;
        const entryClass = stagger ? ' heatmap-cell-enter' : '';
        const delayIndex = weekIndex * 7 + dayIndex;
        return `<button class="heatmap-cell level-${intensity}${entryClass}" style="--heatmap-delay:${Math.min(delayIndex * 7, 420)}ms" type="button" data-heatmap-date="${dateKey}" aria-label="${ariaLabel}" aria-describedby="heatmap-tooltip" title="${ariaLabel}"></button>`;
      }).join('');
      return `<div class="heatmap-week" role="group" aria-label="Week starting ${weekLabel}">${cells}</div>`;
    }).join('');
    hasRenderedHeatmap = true;
    animateNumber(document.querySelector('#activity-active-days'), activeDates.size);
    animateNumber(document.querySelector('#activity-total'), visibleActivities.length);
    animateNumber(document.querySelector('#activity-streak'), getCurrentStreak(grouped));
    bindHeatmapCellEvents();
  }

  function showHeatmapTooltip(cell) {
    const tooltip = document.querySelector('#heatmap-tooltip');
    const activities = groupActivitiesByDate().get(cell.dataset.heatmapDate) || [];
    const date = new Date(`${cell.dataset.heatmapDate}T12:00:00`);
    const heading = document.createElement('strong');
    heading.textContent = new Intl.DateTimeFormat(undefined, { year:'numeric', month:'long', day:'numeric' }).format(date);
    const summary = document.createElement('p');
    summary.textContent = `${activities.length} ${activities.length === 1 ? 'activity' : 'activities'}`;
    const list = document.createElement('ul');
    activities.forEach(activity => {
      const item = document.createElement('li');
      item.textContent = getActivityDescription(activity);
      list.append(item);
    });
    if (!activities.length) {
      const item = document.createElement('li');
      item.textContent = 'No activity recorded';
      list.append(item);
    }
    tooltip.replaceChildren(heading, summary, list);
    tooltip.hidden = false;
    if (activeTooltipCell !== cell) pinnedTooltipCell = null;
    activeTooltipCell = cell;
    const rect = cell.getBoundingClientRect();
    const width = Math.min(280, window.innerWidth - 24);
    const left = Math.max(12, Math.min(rect.left, window.innerWidth - width - 12));
    tooltip.style.width = `${width}px`;
    tooltip.style.left = `${left}px`;
    tooltip.style.top = `${Math.min(rect.bottom + 9, window.innerHeight - tooltip.offsetHeight - 12)}px`;
  }

  function hideHeatmapTooltip(cell = activeTooltipCell) {
    if (!cell || (activeTooltipCell && cell !== activeTooltipCell)) return;
    const tooltip = document.querySelector('#heatmap-tooltip');
    if (tooltip) tooltip.hidden = true;
    activeTooltipCell = null;
    pinnedTooltipCell = null;
  }

  function bindHeatmapCellEvents() {
    const grid = document.querySelector('#heatmap-grid');
    grid.querySelectorAll('[data-heatmap-date]').forEach(cell => {
      cell.addEventListener('pointerenter', event => { if (event.pointerType !== 'touch') { pinnedTooltipCell = null; showHeatmapTooltip(cell); } });
      cell.addEventListener('pointerleave', () => { if (document.activeElement !== cell && pinnedTooltipCell !== cell) hideHeatmapTooltip(cell); });
      cell.addEventListener('focus', () => showHeatmapTooltip(cell));
      cell.addEventListener('blur', () => hideHeatmapTooltip(cell));
      cell.addEventListener('click', () => {
        if (pinnedTooltipCell === cell) hideHeatmapTooltip(cell);
        else { showHeatmapTooltip(cell); pinnedTooltipCell = cell; }
      });
    });
  }

  function statusLabel(status) {
    return status === 'in-progress' ? 'In progress' : status === 'not-started' ? 'Not started' : 'Completed';
  }

  function renderTasks(animateId = '') {
    const query = searchInput.value.trim().toLocaleLowerCase();
    const shown = tasks.filter(task => (activeFilter === 'all' || task.status === activeFilter) && (!query || `${task.title} ${task.description} ${task.detailedDescription}`.toLocaleLowerCase().includes(query)));
    const shouldStagger = !hasRenderedTasks && !reducedMotion;
    hasRenderedTasks = true;
    taskList.innerHTML = shown.map((task, index) => {
      const current = task.status === 'in-progress';
      const completed = task.status === 'completed';
      const statusClass = task.status;
      const actionLabel = completed ? 'Undo complete' : 'Mark complete';
      const viewAction = `<button type="button" data-action="view" data-task-id="${task.id}">View task</button>`;
      const continueAction = current ? `<a href="${task.taskLink}" data-action="continue" data-task-id="${task.id}">Continue task <span aria-hidden="true">→</span></a>` : '';
      const startAction = task.status === 'not-started' ? `<button type="button" data-action="start" data-task-id="${task.id}">Start task</button>` : '';
      return `<article class="task-card-dash${completed ? ' is-completed' : ''}${current ? ' is-current' : ''}${shouldStagger ? ' task-enter' : ''}${animateId === task.id ? ' task-just-completed' : ''}" style="--card-delay:${Math.min(index * 35, 245)}ms" data-task-card="${task.id}">
        <span class="task-number" aria-hidden="true">${String(task.taskNumber).padStart(2, '0')}</span>
        <div class="task-card-main"><div class="task-card-meta"><span class="task-status ${statusClass}">${statusLabel(task.status)}</span><span>Introduced Day ${task.day}</span></div><h3>${task.title}</h3><p>${task.description}</p></div>
        <div class="task-card-actions">${viewAction}${continueAction}${startAction}<button class="mark-task-button" type="button" data-action="toggle" data-task-id="${task.id}" aria-label="${actionLabel}: ${task.title}">${actionLabel}</button></div>
      </article>`;
    }).join('');
    emptyState.hidden = shown.length > 0;
    updateCounts();
  }

  function updateCounts() {
    const stats = getStats();
    const counts = { all:stats.total, completed:stats.completed, 'in-progress':stats.inProgress, 'not-started':stats.notStarted };
    document.querySelectorAll('[data-filter-count]').forEach(node => { node.textContent = counts[node.dataset.filterCount]; });
    animateNumber(document.querySelector('[data-stat="total"]'), stats.total);
    animateNumber(document.querySelector('[data-stat="completed"]'), stats.completed);
    animateNumber(document.querySelector('[data-stat="in-progress"]'), stats.inProgress);
    animateNumber(document.querySelector('[data-stat="not-started"]'), stats.notStarted);
    animateNumber(document.querySelector('[data-stat="percentage"]'), stats.percentage, 1);
    animateNumber(document.querySelector('#progress-percent'), stats.percentage, 1);
    animateNumber(document.querySelector('#progress-completed'), stats.completed);
    document.querySelector('#progress-done-label').textContent = `${stats.completed} completed`;
    document.querySelector('#progress-left-label').textContent = `${stats.remaining} remaining`;
    const progressbar = document.querySelector('.progress-track');
    progressbar.setAttribute('aria-valuenow', String(stats.completed));
    document.querySelector('#progress-fill').style.width = `${stats.percentage}%`;
    document.querySelector('#progress-message').textContent = stats.percentage === 100 ? 'Journey complete!' : stats.completed >= 5 ? 'Excellent momentum.' : stats.completed ? 'Keep it moving.' : 'A strong start.';
    updateCurrentTask();
  }

  function getTaskStartDate(taskId) {
    const firstStart = activityLog.filter(activity => activity.type === 'task_started' && activity.referenceId === taskId).sort((a, b) => a.timestamp.localeCompare(b.timestamp))[0];
    return firstStart ? `Started ${new Intl.DateTimeFormat(undefined, { month:'short', day:'numeric', year:'numeric' }).format(new Date(firstStart.timestamp))}` : 'Start date not recorded';
  }

  function updateCurrentTask() {
    const current = getCurrentTask();
    const nextTask = tasks.find(task => task.status === 'not-started');
    const allComplete = tasks.every(task => task.status === 'completed');
    const suggestion = document.querySelector('#current-task-suggestion');
    const action = document.querySelector('#current-task-action');
    const status = document.querySelector('#current-task-status');
    const number = document.querySelector('#current-task-number');
    const title = document.querySelector('#current-task-title');
    const description = document.querySelector('#current-task-description');
    const day = document.querySelector('#current-task-day');
    const startDate = document.querySelector('#current-task-start-date');
    const label = document.querySelector('#current-card-label');
    if (current) {
      label.textContent = 'CURRENT TASK';
      number.textContent = String(current.taskNumber).padStart(2, '0');
      title.textContent = current.title;
      description.textContent = current.description;
      day.textContent = `Introduced Day ${current.day}`;
      startDate.textContent = getTaskStartDate(current.id);
      status.hidden = false;
      status.innerHTML = '<i></i> In Progress';
      action.hidden = false;
      action.href = current.taskLink;
      action.dataset.taskId = current.id;
      action.innerHTML = 'Continue Task <span aria-hidden="true">→</span>';
      suggestion.hidden = true;
    } else {
      label.textContent = allComplete ? 'INTERNSHIP COMPLETE' : 'NO ACTIVE TASK';
      number.textContent = nextTask ? String(nextTask.taskNumber).padStart(2, '0') : '✓';
      title.textContent = allComplete ? 'All tasks completed' : 'No active task';
      description.textContent = allComplete ? 'You completed the 30-day internship journey.' : 'Choose a task to continue your internship journey.';
      day.textContent = allComplete ? '30-day journey complete' : 'No task is currently in progress';
      startDate.textContent = '';
      status.hidden = true;
      action.hidden = true;
      suggestion.hidden = !nextTask;
      if (nextTask) {
        document.querySelector('#suggested-task-title').textContent = `Task ${String(nextTask.taskNumber).padStart(2, '0')} · ${nextTask.title}`;
        document.querySelector('#suggested-task-description').textContent = nextTask.description;
        document.querySelector('#suggested-task-start').dataset.taskId = nextTask.id;
      }
    }
  }

  function setFilter(filter) {
    activeFilter = filter;
    document.querySelectorAll('.task-filter').forEach(button => {
      const selected = button.dataset.filter === filter;
      button.classList.toggle('is-selected', selected);
      button.setAttribute('aria-pressed', String(selected));
    });
    renderTasks();
  }

  function openStatisticsTarget(target) {
    const behavior = reducedMotion ? 'auto' : 'smooth';
    if (target === 'progress') {
      document.querySelector('#progress').scrollIntoView({ behavior, block:'start' });
      return;
    }
    setFilter(target);
    document.querySelector('#tasks').scrollIntoView({ behavior, block:'start' });
    document.querySelectorAll('.task-filter').forEach(button => {
      if (button.dataset.filter === target) button.focus({ preventScroll:true });
    });
  }

  function showToast(message, kind = 'success') {
    const toast = document.createElement('div');
    toast.className = 'dashboard-toast';
    toast.innerHTML = `<span class="dashboard-toast-icon" aria-hidden="true">${kind === 'success' ? '✓' : 'i'}</span><span></span>`;
    toast.lastElementChild.textContent = message;
    toastRegion.append(toast);
    window.setTimeout(() => toast.remove(), 3600);
  }

  function celebrateCompletion() {
    if (celebrationShownThisSession) return;
    try {
      if (window.localStorage.getItem(CELEBRATION_KEY) === 'true') return;
      window.localStorage.setItem(CELEBRATION_KEY, 'true');
    } catch { /* Celebration remains a one-time transition in this page session. */ }
    celebrationShownThisSession = true;
    showToast('Congratulations, Emmanuel — all eight internship tasks are complete!');
    if (reducedMotion) return;
    const layer = document.querySelector('#celebration-layer');
    const colors = ['#55c7f4', '#3286f6', '#aa8cff', '#55d6a3', '#ffca72'];
    for (let i = 0; i < 72; i += 1) {
      const piece = document.createElement('i');
      piece.className = 'confetti-piece';
      piece.style.left = `${Math.random() * 100}%`;
      piece.style.background = colors[i % colors.length];
      piece.style.animationDelay = `${Math.random() * .55}s`;
      piece.style.setProperty('--drift', `${Math.round(Math.random() * 170 - 85)}px`);
      layer.append(piece);
      window.setTimeout(() => piece.remove(), 3600);
    }
  }

  function changeTaskStatus(taskId) {
    const task = tasks.find(item => item.id === taskId);
    if (!task) return;
    const wasComplete = getStats().completed === tasks.length;
    const wasCompleted = task.status === 'completed';
    task.status = wasCompleted ? 'not-started' : 'completed';
    if (task.id === primaryCurrentTaskId && task.status !== 'in-progress') primaryCurrentTaskId = null;
    saveStatuses();
    renderTasks(task.status === 'completed' ? task.id : '');
    if (selectedTaskId === task.id && modal.open) populateModal(task);
    if (task.status === 'completed') {
      recordActivity('task_completed', task.id);
      showToast(`${task.title} marked complete.`);
    }
    else showToast(`${task.title} is back in your task list.`, 'info');
    if (!wasComplete && getStats().completed === tasks.length) celebrateCompletion();
  }

  function startTask(taskId) {
    const task = tasks.find(item => item.id === taskId);
    if (!task || task.status !== 'not-started') return;
    task.status = 'in-progress';
    primaryCurrentTaskId = task.id;
    saveStatuses();
    renderTasks();
    recordActivity('task_started', task.id);
    showToast(`${task.title} is now your current task.`);
  }

  function continueTask(taskId) {
    const task = tasks.find(item => item.id === taskId && item.status === 'in-progress');
    if (!task) return;
    primaryCurrentTaskId = task.id;
    saveStatuses();
    updateCurrentTask();
  }

  function populateModal(task) {
    selectedTaskId = task.id;
    document.querySelector('#modal-kicker').innerHTML = `<span></span> TASK ${String(task.taskNumber).padStart(2, '0')} · INTRODUCED DAY ${task.day}`;
    document.querySelector('#modal-title').textContent = task.title;
    document.querySelector('#modal-description').textContent = task.description;
    document.querySelector('#modal-detail').textContent = task.detailedDescription;
    document.querySelector('#modal-objectives').innerHTML = task.learningObjectives.map(objective => `<li>${objective}</li>`).join('');
    document.querySelector('#modal-status').innerHTML = `<span class="task-status ${task.status}">${statusLabel(task.status)}</span>`;
    const link = document.querySelector('#modal-task-link');
    link.href = task.taskLink;
    document.querySelector('#modal-complete').textContent = task.status === 'completed' ? 'Undo completion' : 'Mark as completed';
  }

  function openModal(task) {
    lastFocusedElement = document.activeElement;
    populateModal(task);
    if (!modal.open) modal.showModal();
    recordActivity('task_details_viewed', task.id);
    window.requestAnimationFrame(() => document.querySelector('.modal-close').focus());
  }

  function closeModal() {
    if (!modal.open) return;
    window.clearTimeout(modalCloseTimer);
    if (!reducedMotion) {
      modal.classList.add('is-closing');
      modalCloseTimer = window.setTimeout(() => { modal.close(); modal.classList.remove('is-closing'); }, 145);
    } else modal.close();
  }

  function initTechnologyExplorer() {
    const content = {
      next:{ label:'FRAMEWORK · REACT ECOSYSTEM', title:'Build full-stack experiences with Next.js', description:'Next.js is a React framework that adds routing and rendering options for production web apps. Teams can render pages on the server, generate static pages ahead of time, or combine approaches to suit the experience.', usecases:'Content-rich sites · E-commerce · Full-stack web apps', associated:['React','TypeScript','Node.js'], symbol:'N', chips:['React','SSR','Static'], href:'https://nextjs.org/docs' },
      vue:{ label:'PROGRESSIVE JAVASCRIPT FRAMEWORK', title:'Create reactive interfaces with Vue.js', description:'Vue is a JavaScript framework for building user interfaces. Its component model and reactive state system help developers compose an interface from reusable pieces and update the view when data changes.', usecases:'Interactive websites · Single-page apps · Incremental upgrades', associated:['Components','Reactivity','Vite'], symbol:'V', chips:['Reactive','SFC','Vite'], href:'https://vuejs.org/guide/' },
      angular:{ label:'TYPESCRIPT APPLICATION PLATFORM', title:'Build structured applications with Angular', description:'Angular is a TypeScript-based web application platform with a component architecture and an integrated toolset. It is commonly used for larger applications that benefit from consistent conventions and built-in capabilities.', usecases:'Enterprise apps · Internal tools · Complex web apps', associated:['TypeScript','Components','RxJS'], symbol:'A', chips:['TypeScript','CLI','RxJS'], href:'https://angular.dev/overview' },
      backend:{ label:'SERVER-SIDE APPLICATION DEVELOPMENT', title:'Power experiences with backend development', description:'Backend development implements the server-side logic behind an application. A backend can expose APIs, validate requests, manage authentication, interact with databases and return data to a frontend.', usecases:'APIs · Authentication · Data-driven applications', associated:['Node.js','Express.js','Django','Laravel'], symbol:'</>', chips:['APIs','Data','Auth'], href:'https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Server-side' }
    };
    const tabs = Array.from(document.querySelectorAll('.explorer-tab'));
    const panel = document.querySelector('#explorer-content');
    const update = key => {
      const item = content[key];
      recordActivity('technology_explored', key);
      tabs.forEach(tab => { const active = tab.dataset.tech === key; tab.classList.toggle('is-active', active); tab.setAttribute('aria-selected', String(active)); tab.tabIndex = active ? 0 : -1; });
      panel.setAttribute('aria-labelledby', tabs.find(tab => tab.dataset.tech === key).id);
      panel.classList.add('is-changing');
      const apply = () => {
        document.querySelector('#explorer-title').textContent = item.title;
        document.querySelector('#explorer-description').textContent = item.description;
        document.querySelector('#explorer-usecases').textContent = item.usecases;
        document.querySelector('#explorer-associated').innerHTML = item.associated.map(name => `<span>${name}</span>`).join('');
        document.querySelector('#explorer-symbol').textContent = item.symbol;
        document.querySelector('#explorer-chip-one').textContent = item.chips[0];
        document.querySelector('#explorer-chip-two').textContent = item.chips[1];
        document.querySelector('#explorer-chip-three').textContent = item.chips[2];
        document.querySelector('#explorer-doc-link').href = item.href;
        document.querySelector('.explorer-label').textContent = item.label;
        panel.classList.remove('is-changing');
      };
      if (reducedMotion) apply(); else window.setTimeout(apply, 120);
    };
    tabs.forEach((tab, index) => {
      tab.addEventListener('click', () => update(tab.dataset.tech));
      tab.addEventListener('keydown', event => {
        if (!['ArrowLeft','ArrowRight','Home','End'].includes(event.key)) return;
        event.preventDefault();
        const targetIndex = event.key === 'Home' ? 0 : event.key === 'End' ? tabs.length - 1 : (index + (event.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length;
        tabs[targetIndex].focus();
        update(tabs[targetIndex].dataset.tech);
      });
    });
  }

  function initSidebar() {
    const sidebar = document.querySelector('#dashboard-sidebar');
    const button = document.querySelector('.dashboard-menu-button');
    const backdrop = document.querySelector('.dashboard-sidebar-backdrop');
    const close = () => { sidebar.classList.remove('is-open'); button.setAttribute('aria-expanded','false'); button.setAttribute('aria-label','Open dashboard navigation'); backdrop.hidden = true; };
    button.addEventListener('click', () => {
      const open = !sidebar.classList.contains('is-open');
      sidebar.classList.toggle('is-open', open);
      button.setAttribute('aria-expanded', String(open));
      button.setAttribute('aria-label', open ? 'Close dashboard navigation' : 'Open dashboard navigation');
      backdrop.hidden = !open;
    });
    backdrop.addEventListener('click', close);
    sidebar.querySelectorAll('a').forEach(link => link.addEventListener('click', () => { if (window.innerWidth <= 800) close(); }));
    document.addEventListener('keydown', event => { if (event.key === 'Escape') { close(); hideHeatmapTooltip(); } });
    document.querySelectorAll('.dashboard-nav-link[href^="#"]').forEach(link => link.addEventListener('click', () => {
      document.querySelectorAll('.dashboard-nav-link').forEach(item => { item.classList.remove('is-active'); item.removeAttribute('aria-current'); });
      link.classList.add('is-active'); link.setAttribute('aria-current','page');
    }));
  }

  function initModal() {
    document.querySelector('.modal-close').addEventListener('click', closeModal);
    modal.addEventListener('click', event => { if (event.target === modal) closeModal(); });
    modal.addEventListener('close', () => { modal.classList.remove('is-closing'); selectedTaskId = null; if (lastFocusedElement?.isConnected) lastFocusedElement.focus(); });
    modal.addEventListener('cancel', event => { event.preventDefault(); closeModal(); });
    modal.addEventListener('keydown', event => {
      if (event.key !== 'Tab') return;
      const focusable = Array.from(modal.querySelectorAll('a[href],button:not([disabled])')).filter(element => element.offsetParent !== null);
      if (!focusable.length) return;
      const first = focusable[0], last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    });
    document.querySelector('#modal-complete').addEventListener('click', () => { if (selectedTaskId) changeTaskStatus(selectedTaskId); });
  }

  function initReveal() {
    const targets = Array.from(document.querySelectorAll('[data-reveal]'));
    if (reducedMotion || !('IntersectionObserver' in window)) {
      targets.forEach(target => target.classList.add('is-visible'));
      return;
    }
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('is-visible'); observer.unobserve(entry.target); }
    }), { threshold:.12, rootMargin:'0px 0px -30px 0px' });
    targets.forEach(target => observer.observe(target));
  }

  function init() {
    loadStatuses();
    loadActivityLog();
    const now = new Date();
    document.querySelector('#dashboard-date').textContent = new Intl.DateTimeFormat(undefined, { weekday:'short', month:'short', day:'numeric' }).format(now);
    document.querySelector('#dashboard-year').textContent = String(now.getFullYear());
    initInternshipCountdown();
    renderActivityHeatmap();
    renderTasks();
    document.querySelector('.dashboard-stats').addEventListener('click', event => {
      const card = event.target.closest('[data-stat-target]');
      if (card) openStatisticsTarget(card.dataset.statTarget);
    });
    document.querySelectorAll('.task-filter').forEach(button => button.addEventListener('click', () => setFilter(button.dataset.filter)));
    searchInput.addEventListener('input', () => renderTasks());
    taskList.addEventListener('click', event => {
      const button = event.target.closest('[data-action]');
      if (!button) return;
      const task = tasks.find(item => item.id === button.dataset.taskId);
      if (button.dataset.action === 'view' && task) openModal(task);
      if (button.dataset.action === 'toggle') changeTaskStatus(button.dataset.taskId);
      if (button.dataset.action === 'start') startTask(button.dataset.taskId);
      if (button.dataset.action === 'continue' && task) continueTask(task.id);
    });
    document.querySelector('#current-task-action').addEventListener('click', event => {
      const current = getCurrentTask();
      if (current) continueTask(current.id);
      else event.preventDefault();
    });
    document.querySelector('#suggested-task-start').addEventListener('click', event => startTask(event.currentTarget.dataset.taskId));
    document.querySelectorAll('a[href="challenges.html"]').forEach(link => link.addEventListener('click', () => recordActivity('challenge_explored', 'challenge-hub')));
    document.addEventListener('pointerdown', event => {
      if (activeTooltipCell && !event.target.closest?.('.heatmap-cell')) hideHeatmapTooltip();
    });
    document.querySelector('#reset-progress').addEventListener('click', () => {
      if (!window.confirm('Reset your dashboard progress to the initial internship status? Your saved completion changes will be removed.')) return;
      const initial = ['completed','completed','completed','completed','completed','in-progress','not-started','not-started'];
      tasks.forEach((task,index) => { task.status = initial[index]; });
      primaryCurrentTaskId = 'task-06';
      celebrationShownThisSession = false;
      try { window.localStorage.removeItem(TASK_STORAGE_KEY); window.localStorage.removeItem(CELEBRATION_KEY); } catch { /* Reset remains active for this page session. */ }
      renderTasks();
      showToast('Progress has been reset to the starting dashboard state.', 'info');
    });
    initSidebar();
    initModal();
    initTechnologyExplorer();
    initReveal();
    window.requestAnimationFrame(() => document.body.classList.add('is-ready'));
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once:true });
  else init();
})();
