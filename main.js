let students = JSON.parse(localStorage.getItem('students')) || [
  {
    name: 'Иван',
    surname: 'Иванов',
    lastname: 'Иванович',
    birth: '2001-06-12',
    startYear: 2019,
    faculty: 'Информатика'
  },
  {
    name: 'Пётр',
    surname: 'Петров',
    lastname: 'Петрович',
    birth: '2002-09-11',
    startYear: 2017,
    faculty: 'Информатика'
  },
];

function createAppTitle(titleText) {
  const title = document.createElement('h1');
  title.textContent = titleText;
  return title;
}

function createStudentForm() {
  const form = document.createElement('form');
  const surname = document.createElement('input');
  const name = document.createElement('input');
  const lastname = document.createElement('input');
  const birth = document.createElement('input');
  const startYear = document.createElement('input');
  const faculty = document.createElement('input');
  const button = document.createElement('button');

  surname.placeholder = 'Фамилия';
  name.placeholder = 'Имя';
  lastname.placeholder = 'Отчество';
  birth.type = 'date';
  startYear.type = 'number';
  startYear.placeholder = 'Год начала обучения';
  faculty.placeholder = 'Факультет';
  button.textContent = 'Добавить студента';

  form.classList.add('form')
  surname.classList.add('surname')
  name.classList.add('name')
  surname.classList.add('surname')
  lastname.classList.add('lastname')
  birth.classList.add('birth')
  startYear.classList.add('startYear')
  faculty.classList.add('faculty')
  button.classList.add('btn')

  form.append(surname, name, lastname, birth, startYear, faculty, button);

  return {
    form,
    surname,
    name,
    lastname,
    birth,
    startYear,
    faculty,
    button,
  };
}

function createStudentTable() {
  const table = document.createElement('table');
  const thead = document.createElement('thead');
  const tbody = document.createElement('tbody');

  const headerRow = document.createElement('tr');
  const headers = ['ФИО', 'Факультет', 'Дата рождения', 'Год начала обучения'];
  headers.forEach((text) => {
    const th = document.createElement('th');
    th.textContent = text;
    headerRow.append(th);
  });

  thead.append(headerRow);
  table.append(thead);
  table.append(tbody);

  return { table, tbody };
}

function createStudentRow(student) {
  const row = document.createElement('tr');

  const fioCell = document.createElement('td');
  const facultyCell = document.createElement('td');
  const birthCell = document.createElement('td');
  const startCell = document.createElement('td');

  fioCell.textContent = `${student.surname} ${student.name} ${student.lastname}`;
  facultyCell.textContent = student.faculty;
  birthCell.textContent = student.birth;
  startCell.textContent = student.startYear;

  row.append(fioCell, facultyCell, birthCell, startCell);
  return row;
}

function createStudentApp(students) {

  const container = document.createElement('div');
  document.body.append(container);

  const title = createAppTitle('Список студентов');
  const form = createStudentForm();
  const { table, tbody } = createStudentTable();

  container.append(title);
  container.append(form.form);
  container.append(table);

  function render() {
    tbody.innerHTML = '';
    students.forEach((student) => {
      const row = createStudentRow(student);
      tbody.append(row);
    });
  }

  form.form.addEventListener('submit', (e) => {
    e.preventDefault();

    const studentData = {
      surname: form.surname.value,
      name: form.name.value,
      lastname: form.lastname.value,
      birth: form.birth.value,
      startYear: form.startYear.value,
      faculty: form.faculty.value
    };

    students.push(studentData);
    localStorage.setItem('students', JSON.stringify(students));

    console.log('Добавлен студент:', studentData);
    console.log('Текущий массив студентов:', students);

    render();
    form.form.reset();
  });

  render();
}

document.addEventListener('DOMContentLoaded', () => {
  createStudentApp(students);
});
