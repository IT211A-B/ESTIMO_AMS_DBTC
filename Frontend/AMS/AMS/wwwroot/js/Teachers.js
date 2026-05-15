let editRow = null;

function addTeacher() {

    const teacherId = document.getElementById("teacherId").value;
    const fullname = document.getElementById("fullname").value;
    const email = document.getElementById("email").value;
    const course = document.getElementById("course").value;

    if (
        teacherId === "" ||
        fullname === "" ||
        email === "" ||
        course === ""
    ) {
        alert("Please fill all fields!");
        return;
    }

    if (editRow) {

        editRow.cells[0].innerHTML = teacherId;
        editRow.cells[1].innerHTML = fullname;
        editRow.cells[2].innerHTML = email;
        editRow.cells[3].innerHTML = course;

        editRow = null;

    } else {

        const table = document.getElementById("teacherTable");

        const row = table.insertRow();

        row.innerHTML = `
          <td>${teacherId}</td>
          <td>${fullname}</td>
          <td>${email}</td>
          <td>${course}</td>

          <td>

            <div class="actions">

              <i class="fa-solid fa-eye"
              onclick="viewTeacher(this)">
              </i>

              <i class="fa-solid fa-pen-to-square"
              onclick="editTeacher(this)">
              </i>

              <i class="fa-solid fa-trash"
              onclick="deleteTeacher(this)">
              </i>

            </div>

          </td>
        `;
    }

    clearInputs();

}

function clearInputs() {

    document.getElementById("teacherId").value = "";
    document.getElementById("fullname").value = "";
    document.getElementById("email").value = "";
    document.getElementById("course").value = "";

}

function viewTeacher(element) {

    const row =
        element.parentElement.parentElement.parentElement;

    document.getElementById("viewTeacherId").innerHTML =
        "<b>TEACHER ID:</b> " + row.cells[0].innerHTML;

    document.getElementById("viewFullname").innerHTML =
        "<b>FULLNAME:</b> " + row.cells[1].innerHTML;

    document.getElementById("viewEmail").innerHTML =
        "<b>EMAIL:</b> " + row.cells[2].innerHTML;

    document.getElementById("viewCourse").innerHTML =
        "<b>ASSIGNED COURSE/YR LVL:</b> " + row.cells[3].innerHTML;

    document.getElementById("viewModal").style.display = "flex";

}

function closeModal() {

    document.getElementById("viewModal").style.display = "none";

}

function editTeacher(element) {

    const row =
        element.parentElement.parentElement.parentElement;

    document.getElementById("teacherId").value =
        row.cells[0].innerHTML;

    document.getElementById("fullname").value =
        row.cells[1].innerHTML;

    document.getElementById("email").value =
        row.cells[2].innerHTML;

    document.getElementById("course").value =
        row.cells[3].innerHTML;

    editRow = row;

}

function deleteTeacher(element) {

    const row =
        element.parentElement.parentElement.parentElement;

    row.remove();

}
