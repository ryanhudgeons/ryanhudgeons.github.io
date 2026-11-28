// Radius map packs: after a Download tap, show the next steps under that row.
// Nothing is sent anywhere from here.
document.addEventListener('click', function (e) {
  var link = e.target instanceof Element ? e.target.closest('a.get') : null;
  if (!link) return;
  var row = link.closest('tr');
  var table = link.closest('table');
  var panel = table ? document.getElementById(table.getAttribute('data-next') || '') : null;
  if (!row || !panel) return;
  var holder = panel.closest('tr.nextrow');
  if (!holder) {
    holder = document.createElement('tr');
    holder.className = 'nextrow';
    var cell = document.createElement('td');
    cell.colSpan = row.cells.length;
    cell.appendChild(panel);
    holder.appendChild(cell);
  }
  row.after(holder);
  var name = row.querySelector('strong');
  var slot = panel.querySelector('[data-pack]');
  if (name && slot) slot.textContent = name.textContent;
  panel.hidden = false;
});
