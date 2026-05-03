const API = '/api/students';

async function load() {
  const res = await fetch(API);
  const data = await res.json();

  document.getElementById('list').innerHTML =
    data.map(s => `
        <li>
        ${s.name} - ${s.email} (${s.course})
        <button onclick="deleteStudent(${s.id})">Delete</button>
        <button onclick="editStudent(${s.id}, '${s.name}', '${s.email}', '${s.course}')">Edit</button>
        </li>
        `).join('');
    }

async function addStudent() {
  const name = document.getElementById('name').value;
  const email = document.getElementById('email').value;
  const course = document.getElementById('course').value;

  if (!name || !email || !course) return;

  await fetch(API, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, email, course })
  });

  clearInputs();
  load();
}

async function deleteStudent(id) {
  await fetch(`${API}/${id}`, {
    method: 'DELETE'
  });

  load();
}

function editStudent(id, name, email, course) {
  document.getElementById('name').value = name;
  document.getElementById('email').value = email;
  document.getElementById('course').value = course;

  const button = document.querySelector('button');
  button.innerText = 'Update';

  button.onclick = async () => {
    await fetch(`${API}/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: document.getElementById('name').value,
        email: document.getElementById('email').value,
        course: document.getElementById('course').value
      })
    });

    button.innerText = 'Add';
    button.onclick = addStudent;

    clearInputs();
    load();
  };
}

function clearInputs() {
  document.getElementById('name').value = '';
  document.getElementById('email').value = '';
  document.getElementById('course').value = '';
}

load();