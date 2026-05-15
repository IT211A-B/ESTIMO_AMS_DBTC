let editRow = null;

function addStudent() {

    const studentId = document.getElementById("studentId").value;
    const surname = document.getElementById("surname").value;
    const firstname = document.getElementById("firstname").value;
    const middlename = document.getElementById("middlename").value;
    const course = document.getElementById("course").value;
    const year = document.getElementById("year").value;

    if (
        studentId === "" ||
        surname === "" ||
        firstname === "" ||
        middlename === "" ||
        course === "" ||
        year === ""
    ) {
        alert("Please fill all fields!");
        return;
    }

    if (editRow) {

        editRow.cells[0].innerHTML = studentId;
        editRow.cells[1].innerHTML = surname;
        editRow.cells[2].innerHTML = firstname;
        editRow.cells[3].innerHTML = middlename;
        editRow.cells[4].innerHTML = course;
        editRow.cells[5].innerHTML = year;

        editRow = null;

    } else {

        const table = document.getElementById("studentTable");

        const row = table.insertRow();

        row.innerHTML = `
          <td>${studentId}</td>
          <td>${surname}</td>
          <td>${firstname}</td>
          <td>${middlename}</td>
          <td>${course}</td>
          <td>${year}</td>

          <td>
            <div class="actions">

              <i class="fa-solid fa-eye"
                onclick="viewStudent(this)">
              </i>

              <i class="fa-solid fa-pen-to-square"
                onclick="editStudent(this)">
              </i>

              <i class="fa-solid fa-trash"
                onclick="deleteStudent(this)">
              </i>

            </div>
          </td>
        `;
    }

    clearInputs();
}

function clearInputs() {

    document.getElementById("studentId").value = "";
    document.getElementById("surname").value = "";
    document.getElementById("firstname").value = "";
    document.getElementById("middlename").value = "";
    document.getElementById("course").value = "";
    document.getElementById("year").value = "";

}

function viewStudent(element) {

    const row = element.parentElement.parentElement.parentElement;

    document.getElementById("viewStudentId").innerHTML =
        "<b>STUDENT ID:</b> " + row.cells[0].innerHTML;

    document.getElementById("viewSurname").innerHTML =
        "<b>SURNAME:</b> " + row.cells[1].innerHTML;

    document.getElementById("viewFirstname").innerHTML =
        "<b>FIRSTNAME:</b> " + row.cells[2].innerHTML;

    document.getElementById("viewMiddlename").innerHTML =
        "<b>MIDDLENAME:</b> " + row.cells[3].innerHTML;

    document.getElementById("viewCourse").innerHTML =
        "<b>COURSE:</b> " + row.cells[4].innerHTML;

    document.getElementById("viewYear").innerHTML =
        "<b>YEAR LEVEL:</b> " + row.cells[5].innerHTML;

    document.getElementById("viewModal").style.display = "flex";
}

function closeModal() {
    document.getElementById("viewModal").style.display = "none";
}

function editStudent(element) {

    const row = element.parentElement.parentElement.parentElement;

    document.getElementById("studentId").value =
        row.cells[0].innerHTML;

    document.getElementById("surname").value =
        row.cells[1].innerHTML;

    document.getElementById("firstname").value =
        row.cells[2].innerHTML;

    document.getElementById("middlename").value =
        row.cells[3].innerHTML;

    document.getElementById("course").value =
        row.cells[4].innerHTML;

    document.getElementById("year").value =
        row.cells[5].innerHTML;

    editRow = row;
}

function deleteStudent(element) {

    const row = element.parentElement.parentElement.parentElement;

    row.remove();

}
