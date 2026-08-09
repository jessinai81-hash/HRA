const initialEmployees = [
  { id: 1, name: 'Ava Chen', role: 'HR Manager', department: 'People Ops', salary: 78000, status: 'Active' },
  { id: 2, name: 'Noah Patel', role: 'Recruiter', department: 'Talent', salary: 62000, status: 'Pending' },
  { id: 3, name: 'Mia Garcia', role: 'HR Generalist', department: 'People Ops', salary: 71000, status: 'On Leave' },
];

const storageKey = 'hr-app-employees';
const employeeForm = document.getElementById('employee-form');
const employeeList = document.getElementById('employee-list');
const searchInput = document.getElementById('search');

let employees = loadEmployees();

function loadEmployees() {
  const saved = localStorage.getItem(storageKey);
  return saved ? JSON.parse(saved) : initialEmployees;
}

function saveEmployees() {
  localStorage.setItem(storageKey, JSON.stringify(employees));
}

function getFilteredEmployees() {
  const query = searchInput.value.trim().toLowerCase();
  if (!query) return employees;
  return employees.filter((employee) => {
    const haystack = `${employee.name} ${employee.role}`.toLowerCase();
    return haystack.includes(query);
  });
}

function renderStats() {
  document.getElementById('total-employees').textContent = employees.length;
  document.getElementById('active-employees').textContent = employees.filter((employee) => employee.status === 'Active').length;
  document.getElementById('pending-employees').textContent = employees.filter((employee) => employee.status === 'Pending').length;
}

function renderEmployees() {
  const visibleEmployees = getFilteredEmployees();

  if (!visibleEmployees.length) {
    employeeList.innerHTML = '<div class="empty-state">No employees match your search.</div>';
    return;
  }

  employeeList.innerHTML = visibleEmployees
    .map(
      (employee) => `
        <article class="employee-card">
          <div class="meta">
            <strong>${employee.name}</strong>
            <span>${employee.role} • ${employee.department}</span>
            <span>$${employee.salary.toLocaleString()}</span>
            <span class="badge">${employee.status}</span>
          </div>
          <button class="delete-btn" data-id="${employee.id}">Remove</button>
        </article>
      `
    )
    .join('');
}

function render() {
  renderStats();
  renderEmployees();
}

employeeForm.addEventListener('submit', (event) => {
  event.preventDefault();

  const employee = {
    id: Date.now(),
    name: document.getElementById('name').value.trim(),
    role: document.getElementById('role').value.trim(),
    department: document.getElementById('department').value.trim(),
    salary: Number(document.getElementById('salary').value),
    status: document.getElementById('status').value,
  };

  if (!employee.name || !employee.role || !employee.department) return;

  employees.unshift(employee);
  saveEmployees();
  employeeForm.reset();
  render();
});

searchInput.addEventListener('input', render);

employeeList.addEventListener('click', (event) => {
  const button = event.target.closest('button[data-id]');
  if (!button) return;

  const id = Number(button.dataset.id);
  employees = employees.filter((employee) => employee.id !== id);
  saveEmployees();
  render();
});

render();
