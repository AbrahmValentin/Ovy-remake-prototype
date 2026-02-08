// ===== TEMA PERSISTENTE =====
document.addEventListener("DOMContentLoaded", () => {
    const theme = localStorage.getItem("theme") || "light";
    document.body.classList.remove("light", "dark");
    document.body.classList.add(theme);
});

// ===== VOLVER AL MENÚ =====
function goBack() {
    window.location.href = "main.html";
}
