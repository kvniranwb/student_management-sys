const tableBody = document.getElementById("studentTableBody");
const searchInput = document.getElementById("search");
const genderTables = document.getElementById("genderTables");

let students = [];

// Fetch JSON Data
fetch("https://gist.githubusercontent.com/harsh3195/b441881e0020817b84e34d27ba448418/raw/c4fde6f42310987a54ae1bc3d9b8bfbafac15617/demo-json-data.json")
  .then(res => res.json())
  .then(data => {
    students = data;
    renderTable(students);
  });

// Render Table
function renderTable(data) {

  genderTables.innerHTML = "";

  tableBody.innerHTML = "";

  data.forEach(student => {

    const row = document.createElement("tr");

    row.innerHTML = `
      <td>${student.id}</td>

      <td>
        <img src="${student.img_src}">
        ${student.first_name} ${student.last_name}
      </td>

      <td>${student.gender}</td>

      <td>${student.class}</td>

      <td>${student.marks}</td>

      <td>${student.passing ? "Passing" : "Failed"}</td>

      <td>${student.email}</td>
    `;

    tableBody.appendChild(row);
  });
}

// Search Function
function searchStudents() {

  const value = searchInput.value.toLowerCase();

  const filtered = students.filter(student => {

    return (
      student.first_name.toLowerCase().includes(value) ||
      student.last_name.toLowerCase().includes(value) ||
      student.email.toLowerCase().includes(value)
    );
  });

  renderTable(filtered);
}

searchInput.addEventListener("input", searchStudents);

document.getElementById("searchBtn")
  .addEventListener("click", searchStudents);

// Sort A-Z
document.getElementById("sortAZ")
  .addEventListener("click", () => {

    const sorted = [...students].sort((a, b) => {

      const nameA = `${a.first_name} ${a.last_name}`;
      const nameB = `${b.first_name} ${b.last_name}`;

      return nameA.localeCompare(nameB);
    });

    renderTable(sorted);
  });

// Sort Z-A
document.getElementById("sortZA")
  .addEventListener("click", () => {

    const sorted = [...students].sort((a, b) => {

      const nameA = `${a.first_name} ${a.last_name}`;
      const nameB = `${b.first_name} ${b.last_name}`;

      return nameB.localeCompare(nameA);
    });

    renderTable(sorted);
  });

// Sort by Marks
document.getElementById("sortMarks")
  .addEventListener("click", () => {

    const sorted = [...students].sort((a, b) => a.marks - b.marks);

    renderTable(sorted);
  });



// Passing sort 
document.getElementById("sortPassing")
  .addEventListener("click", () => {

    const passing = students.filter(student => student.passing);

    renderTable(passing);
  });

// Class sort
document.getElementById("sortClass")
  .addEventListener("click", () => {

    const sorted = [...students].sort((a, b) => a.class - b.class);

    renderTable(sorted);
  });

// Sort by Gender
document.getElementById("sortGender")
  .addEventListener("click", () => {

    tableBody.innerHTML = "";

    genderTables.innerHTML = "";

    const females = students.filter(s => s.gender === "Female");
    const males = students.filter(s => s.gender === "Male");

    createGenderTable("Female Students", females);
    createGenderTable("Male Students", males);
  });

function createGenderTable(title, data) {

  const section = document.createElement("div");

  section.classList.add("gender-section");

  section.innerHTML = `
    <h2>${title}</h2>

    <table>
      <thead>
        <tr>
          <th>ID</th>
          <th>Name</th>
          <th>Gender</th>
          <th>Class</th>
          <th>Marks</th>
          <th>Passing</th>
          <th>Email</th>
        </tr>
      </thead>

      <tbody>
        ${data.map(student => `
          <tr>
            <td>${student.id}</td>

            <td>
              <img src="${student.img_src}">
              ${student.first_name} ${student.last_name}
            </td>

            <td>${student.gender}</td>

            <td>${student.class}</td>

            <td>${student.marks}</td>

            <td>${student.passing ? "Passing" : "Failed"}</td>

            <td>${student.email}</td>
          </tr>
        `).join("")}
      </tbody>
    </table>
  `;

  genderTables.appendChild(section);
}