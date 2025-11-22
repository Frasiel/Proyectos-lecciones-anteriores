document.addEventListener("DOMContentLoaded", function () {
  const btnAnimar = document.getElementById("btnAnimar");
  const btnToggle = document.getElementById("btnToggleHabilidades");
  const btnDark = document.getElementById("btnDarkMode");
  const img = document.getElementById("heroImg");
  const habilidades = document.getElementById("Habilidades");

  
  btnAnimar?.addEventListener("click", function () {
    img.style.transform = "scale(1.2)";
    setTimeout(() => {
      img.style.transform = "scale(1)";
    }, 1000);
  });

  
  btnToggle?.addEventListener("click", function () {
    habilidades.classList.toggle("d-none");
  });

  
  btnDark?.addEventListener("click", function () {
    const html = document.documentElement;
    const current = html.getAttribute("data-bs-theme");
    html.setAttribute("data-bs-theme", current === "dark" ? "light" : "dark");
  });
});


