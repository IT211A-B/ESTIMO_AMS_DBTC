/* SAMPLE USERS */
const users = [
    {
        username: "makapasar_ra_lagi_ko123",
        password: "please123"
    }
];

/* PASSWORD TOGGLE */
const togglePassword =
    document.getElementById("togglePassword");

const password =
    document.getElementById("password");

togglePassword.addEventListener("click", () => {

    const type =
        password.getAttribute("type") === "password"
            ? "text"
            : "password";

    password.setAttribute("type", type);

    togglePassword.classList.toggle("fa-eye");
    togglePassword.classList.toggle("fa-eye-slash");

});

/* LOGIN */
const loginBtn =
    document.getElementById("loginBtn");

const loadingScreen =
    document.getElementById("loadingScreen");

const errorText =
    document.getElementById("errorText");

loginBtn.addEventListener("click", () => {

    const username =
        document.getElementById("username")
            .value.trim();

    const userPassword =
        document.getElementById("password")
            .value.trim();

    const validUser = users.find(user =>
        user.username === username &&
        user.password === userPassword
    );

    if (validUser) {

        errorText.style.display = "none";

        loadingScreen.classList.add("active");

        /* 20 SECOND LOADING */
        setTimeout(() => {

            window.location.href = "/Student"; // ika human sa 20secs nga loading kay mo route siya sa students

        }, 20000);

    } else {

        errorText.style.display = "block";

    }

});
