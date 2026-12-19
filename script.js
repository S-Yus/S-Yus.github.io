document.getElementById("year").textContent = new Date().getFullYear();

const nav = document.querySelector(".nav");
const links = Array.from(nav.querySelectorAll("a"));
const sections = links.map(link => document.querySelector(link.hash));
let activeLink;
let pending = false;

function updateNav() {
  pending = false;
  const top = nav.getBoundingClientRect().bottom + 40;
  const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
  let current = links[0];

  sections.forEach((section, i) => {
    if (section.getBoundingClientRect().top <= top) current = links[i];
  });

  // On a tall screen several anchors can share the same scroll position.
  if (atEnd) {
    const target = links.find((link, i) =>
      link.hash === location.hash && sections[i].getBoundingClientRect().top >= top - 40
    );
    current = target || (window.scrollY > 0 ? links[links.length - 1] : links[0]);
  }

  if (current === activeLink) return;
  activeLink?.removeAttribute("aria-current");
  current.setAttribute("aria-current", "location");
  activeLink = current;
}

function scheduleNav() {
  if (pending) return;
  pending = true;
  requestAnimationFrame(updateNav);
}

if (performance.getEntriesByType("navigation")[0]?.type === "reload") {
  history.scrollRestoration = "manual";
  if (location.hash) history.replaceState(history.state, "", location.pathname + location.search);
  window.scrollTo({ top: 0, behavior: "instant" });
}

updateNav();
window.addEventListener("scroll", scheduleNav, { passive: true });
window.addEventListener("resize", scheduleNav);
window.addEventListener("hashchange", scheduleNav);
window.addEventListener("pageshow", scheduleNav);
