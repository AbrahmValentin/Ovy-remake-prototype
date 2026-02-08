/* === APLICAR TEMA GUARDADO === */
const savedTheme = localStorage.getItem("theme") || "light";
document.body.className = savedTheme;

/* === LOGOUT === */
function logout() {
    window.location.href = "index.html";
}
