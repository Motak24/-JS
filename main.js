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

const calculateAge = (birthday) => {
  const today = new Date();
  const birthDate = new Date(birthday);
  let age = today.getFullYear() - birthDate.getFullYear();
  const monthDiff = today.getMonth() - birthDate.getMonth();
  
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
    age--;
  }
  
  return age;
};

const calculateCourse = (startYear) => {
  const today = new Date();
  const currentYear = today.getFullYear();
  const currentMonth = today.getMonth();
  
  const endYear = parseInt(startYear) + 4;
  
  if (currentYear > endYear || (currentYear === endYear && currentMonth >= 8)) {
    return "закончил";
  }
  
  const course = currentYear - startYear + 1;
  return `${course} курс`;
};

const formatBirthday = (birthday) => {
  const date = new Date(birthday);
  const day = String(date.getDate()).padStart(2, '0');
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const year = date.getFullYear();
  const age = calculateAge(birthday);
  
  return `${day}.${month}.${year} (${age} лет)`;
};

const formatStudyYears = (startYear) => {
  const endYear = parseInt(startYear) + 4;
  const course = calculateCourse(startYear);
  
  return `${startYear}-${endYear} (${course})`;
};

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
  startYear.min = "2000";
  startYear.max = new Date().getFullYear();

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

const createFilters = (onFilterChange) => {
  const filtersContainer = document.createElement("div");
  filtersContainer.classList.add("filters-container");
  
  const fioFilter = document.createElement("input");
  fioFilter.placeholder = "ФИО";
  fioFilter.classList.add("filter-input");
  fioFilter.dataset.filter = "fio";
  
  const facultyFilter = document.createElement("input");
  facultyFilter.placeholder = "Факультет";
  facultyFilter.classList.add("filter-input");
  facultyFilter.dataset.filter = "faculty";
  
  const startYearFilter = document.createElement("input");
  startYearFilter.placeholder = "Год начала обучения";
  startYearFilter.type = "number";
  startYearFilter.classList.add("filter-input");
  startYearFilter.dataset.filter = "startYear";
  
  const endYearFilter = document.createElement("input");
  endYearFilter.placeholder = "Год окончания обучения";
  endYearFilter.type = "number";
  endYearFilter.classList.add("filter-input");
  endYearFilter.dataset.filter = "endYear";
  
  filtersContainer.append(fioFilter, facultyFilter, startYearFilter, endYearFilter);
  
  [fioFilter, facultyFilter, startYearFilter, endYearFilter].forEach(input => {
    input.addEventListener("input", onFilterChange);
  });
  
  return filtersContainer;
}

const createTable = (headers, onHeaderClick) => {
  const table = document.createElement("table");
  const thead = document.createElement("thead");
  const tbody = document.createElement("tbody");

  const headerRow = document.createElement("tr");

  headers.forEach((text, index) => {
    const th = document.createElement("th");
    th.textContent = text;
    th.dataset.sort = index;
    th.style.cursor = "pointer";
    th.addEventListener("click", onHeaderClick);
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
  const studyCell   = document.createElement("td");

  fioCell.textContent     = `${student.surname} ${student.name} ${student.lastname}`;
  facultyCell.textContent = student.faculty;
  birthCell.textContent   = formatBirthday(student.birthday);
  studyCell.textContent   = formatStudyYears(student.startYear);

  row.append(fioCell, facultyCell, birthCell, studyCell);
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

const filterStudents = (students, filters) => {
  return students.filter(student => {
    if (filters.fio && !`${student.surname} ${student.name} ${student.lastname}`.toLowerCase().includes(filters.fio.toLowerCase())) {
      return false;
    }
    
    if (filters.faculty && !student.faculty.toLowerCase().includes(filters.faculty.toLowerCase())) {
      return false;
    }
    
    if (filters.startYear && student.startYear != filters.startYear) {
      return false;
    }

    if (filters.endYear && (parseInt(student.startYear) + 4) != filters.endYear) {
      return false;
    }
    
    return true;
  });
}

const sortStudents = (students, sortField, sortDirection) => {
  return [...students].sort((a, b) => {
    let valueA, valueB;
    
    switch(sortField) {
      case '0': 
        valueA = `${a.surname} ${a.name} ${a.lastname}`.toLowerCase();
        valueB = `${b.surname} ${b.name} ${b.lastname}`.toLowerCase();
        break;
      case '1': 
        valueA = a.faculty.toLowerCase();
        valueB = b.faculty.toLowerCase();
        break;
      case '2': 
        valueA = new Date(a.birthday);
        valueB = new Date(b.birthday);
        break;
      case '3': 
        valueA = parseInt(a.startYear);
        valueB = parseInt(b.startYear);
        break;
      default:
        return 0;
    }
    
    if (valueA < valueB) return sortDirection === 'asc' ? -1 : 1;
    if (valueA > valueB) return sortDirection === 'asc' ? 1 : -1;
    return 0;
  });
}

const createStudentApp = (students) => {
  const root = document.createElement("div");
  document.body.append(root);
  root.classList.add("root");

  renderTitle(root, "Список студентов");

  const filtersContainer = document.createElement("div");
  filtersContainer.classList.add("filters-section");
  root.append(filtersContainer);

  let currentFilters = {};
  let currentSortField = null;
  let currentSortDirection = 'asc';

  const headers       = ["ФИО", "Факультет", "ДР и возраст", "Годы обучения"];
  const studentsTable = createTable(headers, (e) => {
    const field = e.target.dataset.sort;

    if (currentSortField === field) {
      currentSortDirection = currentSortDirection === 'asc' ? 'desc' : 'asc';
    } else {
      currentSortField = field;
      currentSortDirection = 'asc';
    }

    updateTableDisplay();
  });

  const handleCloseModal = (e) => {
    modal.classList.remove("opened");
  }

  const validateFormData = (form, formData) => {
    const dataState = form.querySelector(".dataState");
    let isValid = true;
    

    form.querySelectorAll('input').forEach(input => {
      input.classList.remove('error');
    });

    Object.entries(formData).forEach(([key, value]) => {
      if (value === "") {
        const input = form.querySelector(`.${key}`);
        input.classList.add('error');
        dataState.innerHTML = `Поле "${studentsFieldsMap[key]}" не может быть пустым`;
        isValid = false;
        return false;
      }
    });
    
    if (!isValid) return false;

    const isValidNameWithHyphen = (str) => {
      const regex = /^(?!-)(?!.*--)[A-Za-zА-Яа-яЁё]+(-[A-Za-zА-Яа-яЁё]+)*(?<!-)$/;
      return regex.test(str);
    }

    const literalFields = { surname: formData.surname, name: formData.name, lastname: formData.lastname };

    Object.entries(literalFields).forEach(([key, value]) => {
      if (!isValidNameWithHyphen(value)) {
        const input = form.querySelector(`.${key}`);
        input.classList.add('error');
        dataState.innerHTML = `Поле "${studentsFieldsMap[key]}" может содержать только буквы и дефис`;
        isValid = false;
        return false;
      }
    });
    
    if (!isValid) return false;

    if (new Date(formData.birthday) < new Date('1900-01-01')) {
      form.querySelector('.birthday').classList.add('error');
      dataState.innerHTML = 'Дата рождения не может быть раньше 1900-го года';
      return false;
    }

    const currentYear = new Date().getFullYear();
    if (parseInt(formData.startYear) < 2000) {
      form.querySelector('.startYear').classList.add('error');
      dataState.innerHTML = 'Год начала обучения не может быть раньше 2000-го года';
      return false;
    }

    if (parseInt(formData.startYear) > currentYear) {
      form.querySelector('.startYear').classList.add('error');
      dataState.innerHTML = 'Год начала обучения не может превышать текущий год';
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
    form.querySelectorAll('input').forEach(input => {
      input.classList.remove('error');
    });
    updateTableDisplay();
    handleCloseModal();
  }

  const form = createStudentForm(handleFormSubmit);

  const modal = createModal(form, handleCloseModal);
  renderModal(root, modal);

  const updateTableDisplay = () => {
    let filteredStudents = filterStudents(students, currentFilters);
    
    if (currentSortField !== null) {
      filteredStudents = sortStudents(filteredStudents, currentSortField, currentSortDirection);
    }
    
    updatingStudentsTable(studentsTable, filteredStudents);
  }

  const filters = createFilters((e) => {
    const filterType = e.target.dataset.filter;
    const value = e.target.value.trim();
    
    if (value) {
      currentFilters[filterType] = value;
    } else {
      delete currentFilters[filterType];
    }
    
    updateTableDisplay();
  });
  
  filtersContainer.append(filters);
  renderStudentsTable(root, studentsTable, students);

  const handleModalOpen = () => {
    modal.classList.add("opened");
  }

  renderModalControlButton(root, handleModalOpen);
}

document.addEventListener("DOMContentLoaded", () => {
  createStudentApp(students);
});