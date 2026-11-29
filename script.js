// Alt bilgideki yılı otomatik yaz
document.getElementById("yil").textContent = new Date().getFullYear();

// Telefonda menüyü aç/kapat
const menuBtn = document.querySelector(".menu-btn");
const menu = document.querySelector(".menu");
menuBtn.addEventListener("click", () => {
  const open = menu.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", open);
});
menu.querySelectorAll("a").forEach((a) =>
  a.addEventListener("click", () => menu.classList.remove("open"))
);

// Kaydırdıkça bölümleri yumuşakça göster
const items = document.querySelectorAll(".section h2, .card, .about, .skills, .contact");
if ("IntersectionObserver" in window) {
  items.forEach((el) => el.classList.add("reveal"));
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add("show"); io.unobserve(e.target); }
    });
  }, { threshold: 0.15 });
  items.forEach((el) => io.observe(el));
}
