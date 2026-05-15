let editCard = null;

function openModal() {

    document.getElementById("courseModal")
        .style.display = "flex";

}

function closeModal() {

    document.getElementById("courseModal")
        .style.display = "none";

}

function addCourse() {

    const course =
        document.getElementById("courseSelect").value;

    const teacher =
        document.getElementById("teacherSelect").value;

    const day =
        document.getElementById("dayInput").value;

    const time =
        document.getElementById("timeInput").value;

    if (
        course === "" ||
        teacher === "" ||
        day === "" ||
        time === ""
    ) {
        alert("Please fill all fields!");
        return;
    }

    const grid =
        document.getElementById("coursesGrid");

    if (editCard) {

        editCard.querySelector(".course-title")
            .innerHTML = course;

        editCard.querySelector(".course-details")
            .innerHTML = `
          <p>${teacher}</p>
          <p>${day}</p>
          <p>${time}</p>
        `;

        editCard = null;

    } else {

        const card =
            document.createElement("div");

        card.className = "course-card";

        card.innerHTML = `

          <div class="course-top">

            <div class="course-code">
              NEW-101
            </div>

            <div class="course-title">
              ${course}
            </div>

          </div>

          <div class="course-details">

            <p>${teacher}</p>
            <p>${day}</p>
            <p>${time}</p>

          </div>

          <div class="bottom">

            <button class="manage-btn"
            onclick="editCourse(this)">
              MANAGE
            </button>

            <button class="delete-btn"
            onclick="deleteCourse(this)">
              DELETE
            </button>

          </div>

        `;

        grid.insertBefore(
            card,
            document.querySelector(".add-card")
        );

    }

    closeModal();

    document.getElementById("courseSelect").value = "";
    document.getElementById("teacherSelect").value = "";
    document.getElementById("dayInput").value = "";
    document.getElementById("timeInput").value = "";
    function closeModal() {
        document.getElementById("courseModal").style.display = "none";
    }

}

function deleteCourse(button) {

    const card =
        button.parentElement.parentElement;

    card.remove();

}

function editCourse(button) {

    const card =
        button.parentElement.parentElement;

    const title =
        card.querySelector(".course-title")
            .innerText;

    const details =
        card.querySelectorAll(".course-details p");

    document.getElementById("courseSelect")
        .value = title;

    document.getElementById("teacherSelect")
        .value = details[0].innerText;

    document.getElementById("dayInput")
        .value = details[1].innerText;

    document.getElementById("timeInput")
        .value = details[2].innerText;

    editCard = card;

    openModal();

}
