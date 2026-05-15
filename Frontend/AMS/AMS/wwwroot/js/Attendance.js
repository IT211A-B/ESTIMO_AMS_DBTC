let editRow = null;

function openModal() {

    document.getElementById("attendanceModal")
        .style.display = "flex";

}

function closeModal() {

    document.getElementById("attendanceModal")
        .style.display = "none";

}

function addAttendance() {

    const studentId =
        document.getElementById("studentId").value;

    const studentName =
        document.getElementById("studentName").value;

    const courseYear =
        document.getElementById("courseYear").value;

    const date =
        document.getElementById("date").value;

    const time =
        document.getElementById("time").value;

    const status =
        document.getElementById("status").value;

    if (
        studentId === "" ||
        studentName === "" ||
        courseYear === "" ||
        date === "" ||
        time === ""
    ) {
        alert("Please fill all fields!");
        return;
    }

    if (editRow) {

        editRow.cells[0].innerHTML = studentId;
        editRow.cells[1].innerHTML = studentName;
        editRow.cells[2].innerHTML = courseYear;
        editRow.cells[3].innerHTML = date;
        editRow.cells[4].innerHTML = time;
        editRow.cells[5].innerHTML = status;

        editRow = null;

    } else {

        const table =
            document.getElementById("attendanceTable");

        const row =
            table.insertRow();

        row.innerHTML = `

          <td>${studentId}</td>

          <td>${studentName}</td>

          <td>${courseYear}</td>

          <td>${date}</td>

          <td>${time}</td>

          <td>${status}</td>

          <td>

            <div class="actions">

              <i class="fa-solid fa-pen-to-square"
              onclick="editAttendance(this)">
              </i>

              <i class="fa-solid fa-eye"
              onclick="viewAttendance(this)">
              </i>

              <i class="fa-solid fa-trash"
              onclick="deleteAttendance(this)">
              </i>

            </div>

          </td>

        `;
    }

    closeModal();

    clearInputs();

}

function clearInputs() {

    document.getElementById("studentId").value = "";
    document.getElementById("studentName").value = "";
    document.getElementById("courseYear").value = "";
    document.getElementById("date").value = "";
    document.getElementById("time").value = "";

}

function deleteAttendance(element) {

    const row =
        element.parentElement.parentElement.parentElement;

    row.remove();

}

function editAttendance(element) {

    const row =
        element.parentElement.parentElement.parentElement;

    document.getElementById("studentId").value =
        row.cells[0].innerHTML;

    document.getElementById("studentName").value =
        row.cells[1].innerHTML;

    document.getElementById("courseYear").value =
        row.cells[2].innerHTML;

    document.getElementById("date").value =
        row.cells[3].innerHTML;

    document.getElementById("time").value =
        row.cells[4].innerHTML;

    document.getElementById("status").value =
        row.cells[5].innerHTML;

    editRow = row;

    openModal();

}

function viewAttendance(element) {

    const row =
        element.parentElement.parentElement.parentElement;

    alert(

        "STUDENT ID: " + row.cells[0].innerHTML + "\n\n" +

        "NAME: " + row.cells[1].innerHTML + "\n\n" +

        "COURSE/YR LVL: " + row.cells[2].innerHTML + "\n\n" +

        "DATE: " + row.cells[3].innerHTML + "\n\n" +

        "TIME: " + row.cells[4].innerHTML + "\n\n" +

        "STATUS: " + row.cells[5].innerHTML

    );

}
