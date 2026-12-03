export const PRIORITIES = ['Low', 'Normal', 'High', 'Critical'];
export const STATUSES = ['Open', 'In progress', 'Resolved', 'Closed'];
export const CATEGORIES = ['Access', 'Network', 'Software', 'Hardware', 'Other'];
export const ASSIGNEES = ['Unassigned', 'Jose Chaviano'];
export const SLA_HOURS = {Low: 72, Normal: 24, High: 8, Critical: 2};

export function validateTicket(input) {
  const errors = {};
  const title = String(input.title ?? '').trim();
  const description = String(input.description ?? '').trim();
  if (title.length < 5 || title.length > 100) errors.title = 'Enter a title with 5 to 100 characters.';
  if (description.length < 10 || description.length > 2000) errors.description = 'Enter a description with 10 to 2,000 characters.';
  if (!PRIORITIES.includes(input.priority)) errors.priority = 'Select a valid priority.';
  if (!CATEGORIES.includes(input.category)) errors.category = 'Select a valid category.';
  return errors;
}
export function createTicket(input, {id, now = new Date().toISOString()} = {}) {
  const errors = validateTicket(input);
  if (Object.keys(errors).length) throw new Error(Object.values(errors).join(' '));
  return {id: id ?? `GD-${crypto.randomUUID().slice(0,8).toUpperCase()}`, title: input.title.trim(), description: input.description.trim(), priority: input.priority, category: input.category, status: 'Open', assignee: 'Unassigned', createdAt: now, updatedAt: now, notes: []};
}
export function filterTickets(tickets, {query = '', status = 'All', priority = 'All'} = {}) {
  const term = query.trim().toLowerCase();
  return tickets.filter(t => (status === 'All' || t.status === status) && (priority === 'All' || t.priority === priority) && `${t.id} ${t.title} ${t.description} ${t.category}`.toLowerCase().includes(term));
}
export function updateTicket(ticket, changes, now = new Date().toISOString()) {
  if (changes.status !== undefined && !STATUSES.includes(changes.status)) throw new Error('Invalid status.');
  if (changes.assignee !== undefined && !ASSIGNEES.includes(changes.assignee)) throw new Error('Invalid assignee.');
  return {...ticket, ...(changes.status !== undefined ? {status: changes.status} : {}), ...(changes.assignee !== undefined ? {assignee: changes.assignee} : {}), updatedAt: now};
}
export function addNote(ticket, text, now = new Date().toISOString()) {
  const clean = String(text ?? '').trim();
  if (!clean || clean.length > 1000) throw new Error('Enter a note with 1 to 1,000 characters.');
  return {...ticket, updatedAt: now, notes: [...ticket.notes, {text: clean, at: now}]};
}
export function isOverdue(ticket, now = new Date()) {
  return !['Resolved','Closed'].includes(ticket.status) && (now - new Date(ticket.createdAt)) / 3600000 > SLA_HOURS[ticket.priority];
}
export function metrics(tickets, now = new Date()) {
  return {total: tickets.length, active: tickets.filter(t => !['Resolved','Closed'].includes(t.status)).length, resolved: tickets.filter(t => ['Resolved','Closed'].includes(t.status)).length, overdue: tickets.filter(t => isOverdue(t, now)).length};
}
export function csvCell(value) {
  let safe = String(value ?? '');
  if (/^[\s]*[=+@-]/.test(safe)) safe = `'${safe}`;
  return `"${safe.replaceAll('"', '""')}"`;
}
export function toCsv(tickets) {
  const fields = ['id','title','category','priority','status','assignee','createdAt'];
  return [fields.map(csvCell).join(','), ...tickets.map(t => fields.map(f => csvCell(t[f])).join(','))].join('\r\n');
}
