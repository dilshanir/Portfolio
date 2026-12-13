const nav = document.querySelector(".nav");
const menu = document.getElementById("menu");
const toggle = document.querySelector(".nav__toggle");
const links = [...menu.querySelectorAll("a:not(.btn)")];

function setMenu(open) {
  menu.classList.toggle("open", open);
  toggle.setAttribute("aria-expanded", open);
  toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  document.body.style.overflow = open ? "hidden" : "";
}

toggle.addEventListener("click", () => setMenu(!menu.classList.contains("open")));
menu.addEventListener("click", (e) => e.target.closest("a") && setMenu(false));
document.addEventListener("keydown", (e) => e.key === "Escape" && setMenu(false));
matchMedia("(min-width: 961px)").addEventListener("change", () => setMenu(false));

addEventListener("scroll", () => nav.classList.toggle("scrolled", scrollY > 8), { passive: true });

// Highlight the nav link of the section in view (only sections that exist yet).
const sections = links.map((a) => document.querySelector(a.hash)).filter(Boolean);
const io = new IntersectionObserver(
  (entries) => entries.forEach((en) => {
    if (!en.isIntersecting) return;
    links.forEach((a) => a.classList.toggle("active", a.hash === "#" + en.target.id));
  }),
  { rootMargin: "-45% 0px -50% 0px" }
);
sections.forEach((s) => io.observe(s));

// mailto does nothing without a mail app, so also copy the address and say so.
const toast = document.createElement("p");
toast.className = "toast";
toast.setAttribute("role", "status");
document.body.append(toast);
let toastTimer;
document.querySelectorAll('a[href^="mailto:"]').forEach((a) => a.addEventListener("click", async () => {
  const email = a.getAttribute("href").slice(7);
  let message = "Email me at " + email;
  try { await navigator.clipboard.writeText(email); message = "Email address copied: " + email; } catch {}
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 5000);
}));
