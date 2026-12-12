/* Page 1 – Home Page | Assigned to: Salafa */
document.addEventListener("DOMContentLoaded", () => {
  const events = DataAPI.events().filter(isUpcoming).sort((a, b) => a.date.localeCompare(b.date));
  const featured = events.filter(e => e.featured).slice(0, 3);
  const list = featured.length ? featured : events.slice(0, 3);
  $("#featured-events").innerHTML = list.length
    ? list.map(eventCard).join("")
    : `<div class="empty-state">No upcoming events right now.</div>`;

  const societies = DataAPI.societies().slice().sort((a, b) => b.members - a.members).slice(0, 4);
  $("#featured-societies").innerHTML = societies.map(societyCard).join("");

  // "Happening next" list in hero
  $("#next-up").innerHTML = events.slice(0, 3).map(ev => `
    <li><a href="event-details.html?id=${ev.id}">${escapeHTML(ev.title)}</a>
    <small>${formatDate(ev.date)} · ${escapeHTML(ev.venue)}</small></li>`).join("")
    || "<li><small>No upcoming events.</small></li>";

  // Quick stats
  $("#stat-events").textContent = events.length;
  $("#stat-societies").textContent = DataAPI.societies().length;
  $("#stat-members").textContent = DataAPI.societies().reduce((t, s) => t + s.members, 0);

  // Latest announcement strip
  const ann = DataAPI.announcements().slice().sort((a, b) => b.date.localeCompare(a.date))[0];
  if (ann) {
    $("#latest-ann").innerHTML = `<strong>Latest:</strong> ${escapeHTML(ann.title)} —
      <a href="announcements.html">All announcements</a>`;
  }

  const s = DataAPI.session();
  if (s) $("#welcome-name").textContent = `Welcome back, ${s.name.split(" ")[0]}!`;
});
