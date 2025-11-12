let students = JSON.parse(localStorage.getItem("students")) || [
  {
    name: "Иван",
    surname: "Иванов",
    lastname: "Иванович",
    birthday: "2001-06-12",
    startYear: 2019,
    faculty: "Информатика",
  },
  {
    name: "Пётр",
    surname: "Петров",
    lastname: "Петрович",
    birthday: "2002-09-11",
    startYear: 2017,
    faculty: "Информатика",
  },
];

const studentsFieldsMap = {
  surname:   'Фамилия',
  name:      'Имя',
  lastname:  'Отчество',
  birthday:  'День рождения',
  startYear: 'Год начала обучения',
  faculty:   'Факультет'
}

const renderTitle = (parentNode, titleText) => {
  const title = document.createElement("h1");
  title.textContent = titleText;
  parentNode.append(title);
}

const createModal = (modalContent, onClose) => {
  const backdrop         = document.createElement("div");
  const modal            = document.createElement("div");
  const modalCloseButton = document.createElement("button");

  backdrop.classList.add("backdrop");
  modal.classList.add("modal");
  modalCloseButton.classList.add("modal-close-button");

  const handleContentClick = (e) => {
    e.stopPropagation();
  }

  modal.addEventListener("click", handleContentClick);
  backdrop.addEventListener("click", onClose);
  modalCloseButton.addEventListener("click", onClose);

  backdrop.appendChild(modal);
  modal.append(modalCloseButton)
  modal.append(modalContent);

  return backdrop;
}

const renderModal = (parentNode, modal) => {
  parentNode.append(modal);
}

const createStudentForm = (onSubmit) => {
  const form          = document.createElement("form");
  const surname       = document.createElement("input");
  const name          = document.createElement("input");
  const lastname      = document.createElement("input");
  const birthday      = document.createElement("input");
  const startYear     = document.createElement("input");
  startYear.value     = "2000";
  startYear.min       = "2000"; 
  const faculty       = document.createElement("input");
  const buttonWrapper = document.createElement("div");
  const dataState     = document.createElement("p");
  const button        = document.createElement("button");

  surname.placeholder   = "Фамилия";
  name.placeholder      = "Имя";
  lastname.placeholder  = "Отчество";
  startYear.placeholder = "Год начала обучения";
  faculty.placeholder   = "Факультет";

  birthday.type  = "date";
  startYear.type = "number";

  button.textContent = "Добавить студента";

  form.classList.add("form");
  surname.classList.add("surname");
  name.classList.add("name");
  lastname.classList.add("lastname");
  birthday.classList.add("birthday");
  startYear.classList.add("startYear");
  faculty.classList.add("faculty");
  buttonWrapper.classList.add("buttonWrapper");
  dataState.classList.add("dataState");
  button.classList.add("btn");

  buttonWrapper.append(dataState);
  buttonWrapper.append(button);

  form.append(surname, name, lastname, birthday, startYear, faculty, buttonWrapper);
  form.addEventListener("submit", onSubmit);

  return form;
}

const createFilter = (onFilterChange) => {
  const filterContainer = document.createElement("div");
  filterContainer.classList.add("filter-container");

  const fioFilter = document.createElement("input");
  fioFilter.placeholder = "Поиск по ФИО (фамилия, имя, отчество)";
  fioFilter.classList.add("filter-fio");
  
  const handleFilterChange = () => {
    const filterValue = fioFilter.value.trim().toLowerCase();
    onFilterChange(filterValue);
  };
  
  fioFilter.addEventListener("input", handleFilterChange);
  
  filterContainer.append(fioFilter);
  return filterContainer;
}

const filterStudents = (students, filterValue) => {
  if (!filterValue) {
    return students;
  }
  
  return students.filter(student => {
    const fullName = `${student.surname} ${student.name} ${student.lastname}`.toLowerCase();
    return fullName.includes(filterValue);
  });
}

const createTable = (headers) => {
  const table = document.createElement("table");
  const thead = document.createElement("thead");
  const tbody = document.createElement("tbody");

  const headerRow = document.createElement("tr");

  headers.forEach(text => {
    const th = document.createElement("th");
    th.textContent = text;
    headerRow.append(th);
  });

  thead.append(headerRow);
  table.append(thead);
  table.append(tbody);

  return table;
}

const createStudentRow = (student) => {
  const row = document.createElement("tr");

  const fioCell     = document.createElement("td");
  const facultyCell = document.createElement("td");
  const birthCell   = document.createElement("td");
  const startCell   = document.createElement("td");

  fioCell.textContent     = `${student.surname} ${student.name} ${student.lastname}`;
  facultyCell.textContent = student.faculty;
  birthCell.textContent   = student.birthday;
  startCell.textContent   = student.startYear;

  row.append(fioCell, facultyCell, birthCell, startCell);
  return row;
}

const updatingStudentsTable = (table, newData) => {
  const tbody = table.querySelector("tbody");

  tbody.innerHTML = "";
  
  newData.forEach((student) => {
    const row = createStudentRow(student);
    tbody.append(row);
  });
}

const renderStudentsTable = (parentNode, table, initialData) => {
  updatingStudentsTable(table, initialData);
  parentNode.append(table);
}

const renderModalControlButton = (parentNode, onClick) => {
  const button = document.createElement("button");

  button.classList.add('modal-control-button');
  button.textContent = "Добавить студента";

  button.addEventListener("click", onClick);

  parentNode.append(button);
}

const createStudentApp = (students) => {
  const root = document.createElement("div");
  document.body.append(root);
  root.classList.add("root");

  renderTitle(root, "Список студентов");

  const headers       = ["ФИО", "Факультет", "Дата рождения", "Год начала обучения"];
  const studentsTable = createTable(headers);

  const filterContainer = createFilter((filterValue) => {
    const filteredStudents = filterStudents(students, filterValue);
    updatingStudentsTable(studentsTable, filteredStudents);
  });
  
  root.append(filterContainer);

  const handleCloseModal = (e) => {
    modal.classList.remove("opened");
  }

  const validateFormData = (form, formData) => {
    const dataState = form.querySelector(".dataState");

    if (Object.values(formData).some(value => value === "")) {
      const emptyFieldEntry = Object.entries(formData).find(([key, value]) => value === "");
      dataState.innerHTML = `Поле "${studentsFieldsMap[emptyFieldEntry[0]]}" не может быть пустым!`;
      return false;
    }

    const isValidNameWithHyphen = (str) => {
      const regex = /^(?!-)(?!.*--)[A-Za-zА-Яа-яЁё]+(-[A-Za-zА-Яа-яЁё]+)*(?<!-)$/;
      return regex.test(str);
    }

    const literalFields = { surname: formData.surname, name: formData.name, lastname: formData.lastname };

    if (Object.values(literalFields).some(value => !isValidNameWithHyphen(value))) {
      const notLiteralFieldEntry = Object.entries(literalFields).find(([key, value]) => !isValidNameWithHyphen(value));
      dataState.innerHTML = `Поле "${studentsFieldsMap[notLiteralFieldEntry[0]]}" может содержать только буквы и дефис!`;
      return false;
    }

    if (new Date(formData.birthday) < new Date('1900-01-01')) {
      dataState.innerHTML = 'Дата рождения не может быть раньше 1900-го года!';
      return false;
    }

    if (new Date(formData.birthday) > new Date()) {
      dataState.innerHTML = 'Дата рождения не может превышать текущую!';
      return false;
    } 

    if (new Date(formData.startYear) < new Date('1999-12-31')) {
      dataState.innerHTML = 'Год начала обучения не может быть раньше 2000-го года!';
      return false;
    }

    if (new Date(formData.startYear) > new Date()) {
      dataState.innerHTML = 'Год начала обучения не может превышать текущий год!';
      return false;
    } 

    return true;
  }

  const handleFormSubmit = (e) => {
    e.preventDefault();

    const form = e.target;

    const newStudent = {
      surname:   form.querySelector(".surname").value.trim(),
      name:      form.querySelector(".name").value.trim(),
      lastname:  form.querySelector(".lastname").value.trim(),
      birthday:  form.querySelector(".birthday").value.trim(),
      startYear: form.querySelector(".startYear").value.trim(),
      faculty:   form.querySelector(".faculty").value.trim(),
    };

    if (!validateFormData(form, newStudent)) {
      return;
    }

    students.push(newStudent);
    localStorage.setItem("students", JSON.stringify(students));

    console.log("Добавлен студент:", newStudent);
    console.log("Текущий массив студентов:", students);

    form.reset();
    form.querySelector('.dataState').innerHTML = "";
    updatingStudentsTable(studentsTable, students);
    handleCloseModal();
  }

  const form = createStudentForm(handleFormSubmit);

  const modal = createModal(form, handleCloseModal);
  renderModal(root, modal);

  renderStudentsTable(root, studentsTable, students);

  const handleModalOpen = () => {
    modal.classList.add("opened");
  }

  renderModalControlButton(root, handleModalOpen);
}

document.addEventListener("DOMContentLoaded", () => {
  createStudentApp(students);
});

