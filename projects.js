const display = document.querySelector(".project-display");
const triggers = [...display.querySelectorAll(".project-trigger")];
const panels = triggers.map((trigger) => document.getElementById(trigger.getAttribute("aria-controls")));
const mouseHover = window.matchMedia("(any-hover: hover)");
let active = null;
let pinned = false;

function selectProject(trigger, keepOpen = false) {
  display.querySelector(".draw-result").textContent = "";
  active = trigger;
  pinned = keepOpen;

  triggers.forEach((button, index) => {
    const selected = button === trigger;
    button.setAttribute("aria-expanded", String(selected));
    panels[index].hidden = !selected;
  });
}

selectProject(null);
display.classList.add("is-interactive");

triggers.forEach((trigger) => {
  trigger.addEventListener("pointerenter", (event) => {
    if (!drawing && !pinned && mouseHover.matches && event.pointerType === "mouse" && trigger !== active) {
      const openPanel = panels[triggers.indexOf(active)];
      if (!openPanel?.contains(document.activeElement)) {
        selectProject(trigger);
      }
    }
  });

  trigger.addEventListener("click", () => {
    if (drawing) return;
    if (active === trigger && pinned) {
      selectProject(null);
    } else {
      selectProject(trigger, true);
    }
  });
});

function closePreview() {
  const openPanel = panels[triggers.indexOf(active)];
  if (!pinned && !openPanel?.contains(document.activeElement)) {
    selectProject(null);
  }
}

display.addEventListener("pointerleave", closePreview);
display.addEventListener("focusout", (event) => {
  if (!display.contains(event.relatedTarget) && !display.matches(":hover") && !pinned) {
    selectProject(null);
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape" || !active) return;

  if (display.contains(document.activeElement)) {
    active.focus({preventScroll: true});
  }
  selectProject(null);
});
const draw = display.querySelector(".project-draw");
const result = display.querySelector(".draw-result");
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
let drawing = false;

draw.addEventListener("click", async () => {
  if (drawing) return;
  drawing = true;
  draw.setAttribute("aria-disabled", "true");
  const pool = triggers.filter(button => button !== active);
  const winner = pool[Math.floor(Math.random() * pool.length)];
  if (!reducedMotion.matches) {
    await Promise.allSettled(triggers.map((ball, i) => {
      const direction = i % 2 ? -1 : 1;
      return ball.animate([
        { transform: "none" },
        { transform: `translate(${direction * 14}%, -13%) rotate(${direction * 32}deg)` },
        { transform: `translate(${-direction * 9}%, 5%) rotate(${-direction * 18}deg)` },
        { transform: `translate(${direction * 4}%, -6%) rotate(8deg)` },
        { transform: "none" }
      ], { duration: 620, delay: i * 40, easing: "ease-in-out" }).finished;
    }));
  }
  selectProject(winner, true);
  result.textContent = winner.getAttribute("aria-label");
  drawing = false;
  draw.removeAttribute("aria-disabled");
});
