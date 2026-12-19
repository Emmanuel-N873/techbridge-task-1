// Native details elements remain usable without JavaScript; this keeps one task brief open at a time.
const taskBriefs = document.querySelectorAll('.task-details');

taskBriefs.forEach(brief => {
  brief.addEventListener('toggle', () => {
    if (!brief.open) return;
    taskBriefs.forEach(otherBrief => {
      if (otherBrief !== brief) otherBrief.open = false;
    });
  });
});
