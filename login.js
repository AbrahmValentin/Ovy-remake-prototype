const form = document.getElementById("loginForm");
const errorMsg = document.getElementById("error");
const toggleTheme = document.getElementById("toggleTheme");

const VALID_USER = "prototipo.ovy@losmejoresprogramadores.ru";
const VALID_PASS = "ovy2.0prueba";

/* === CARGAR TEMA GUARDADO === */
const savedTheme = localStorage.getItem("theme") || "light";
document.body.className = savedTheme;

/* === CAMBIAR TEMA === */
toggleTheme.addEventListener("click", () => {
    if (document.body.classList.contains("light")) {
        document.body.className = "dark";
        localStorage.setItem("theme", "dark");
    } else {
        document.body.className = "light";
        localStorage.setItem("theme", "light");
    }
});

/* === LOGIN === */
form.addEventListener("submit", (e) => {
    e.preventDefault();

    const user = document.getElementById("user").value;
    const pass = document.getElementById("password").value;
    const role = document.getElementById("role").value;

    if (
        user === VALID_USER &&
        pass === VALID_PASS &&
        role === "estudiante"
    ) {
        window.location.href = "main.html";
    } else {
        errorMsg.textContent = "Credenciales incorrectas";
    }
});
