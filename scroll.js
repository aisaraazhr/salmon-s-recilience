const root = document.documentElement;
const nav = document.querySelector(".header");
const menu = document.querySelector(".menu");
const intro = document.getElementById("intro");
const cycle = document.querySelector(".cycle-scroll");
const cycleScene = cycle.querySelector(".cycle-scene");
const stagesList = cycle.querySelector(".stages");
const stages = [...stagesList.children].map(node => ({
  node,
  start: Number(node.dataset.start),
  end: Number(node.dataset.end)
}));
const compact = matchMedia("(max-width: 700px), (max-aspect-ratio: 1/1)");
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
const clamp = value => Math.max(0, Math.min(1, value));
const activeSections = [intro, cycle];
let scheduled = false;

const entranceThreshold = .16;
const entranceObserver = new IntersectionObserver(entries => {
  for (const entry of entries) {
    if (!entry.isIntersecting || entry.intersectionRatio < entranceThreshold) continue;
    entry.target.classList.add("is-visible");
    entranceObserver.unobserve(entry.target);
  }
}, { threshold: entranceThreshold });

document.querySelectorAll(".entrance").forEach(node => entranceObserver.observe(node));

function renderScroll() {
  scheduled = false;
  const active = activeSections.filter(section => section.getBoundingClientRect().top <= innerHeight * .48).at(-1);
  nav.querySelectorAll("a[href='#intro'], a[href='#cycles']").forEach(link => {
    if (active && link.hash === "#" + active.id) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  });
  if (reduced.matches) return;

  const introBounds = intro.getBoundingClientRect();
  const introTravel = Math.max(1, Math.min(introBounds.height, innerHeight));
  const pixelsEntering = innerHeight - introBounds.top;
  const pixelsRemaining = introBounds.bottom;
  const introCoverage = clamp(Math.min(pixelsEntering, pixelsRemaining) / introTravel);
  // Use the same easing curve in both directions without a time-based transition.
  const introProgress = introCoverage * introCoverage * (3 - 2 * introCoverage);
  intro.style.setProperty("--intro-progress", introProgress);

  if (compact.matches) {
    const list = stagesList.getBoundingClientRect();
    const revealY = innerHeight * .87;
    const line = clamp((revealY - list.top) / list.height);
    stagesList.style.setProperty("--mobile-line", (line * 100) + "%");
    stages.forEach(({node}) => {
      const opacity = clamp((revealY - node.getBoundingClientRect().top + 38) / 110);
      node.style.setProperty("--stage-opacity", opacity);
    });
    return;
  }

  const travel = cycle.offsetHeight - cycleScene.offsetHeight;
  const progress = clamp(-cycle.getBoundingClientRect().top / Math.max(1, travel));
  cycleScene.style.setProperty("--unrevealed", ((1 - progress) * 100) + "%");
  stages.forEach(({node, start, end}) => {
    node.style.setProperty("--stage-opacity", clamp((progress - start) / (end - start)));
  });
}

function queueRender() {
  if (scheduled) return;
  scheduled = true;
  requestAnimationFrame(renderScroll);
}

function syncMotion() {
  root.classList.toggle("motion", !reduced.matches);
  queueRender();
}

menu.addEventListener("click", event => {
  if (event.target.closest("a")) menu.open = false;
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && menu.open) {
    menu.open = false;
    menu.querySelector("summary").focus();
  }
});
window.addEventListener("scroll", queueRender, { passive: true });
window.addEventListener("resize", queueRender);
compact.addEventListener("change", queueRender);
reduced.addEventListener("change", syncMotion);
syncMotion();
