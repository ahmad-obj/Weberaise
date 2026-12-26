const header = document.querySelector("header")!;
const panels = [...header.querySelectorAll("details")];
const reduced = matchMedia("(prefers-reduced-motion: reduce)");

function dismiss(event?: Event) {
  for (const panel of panels) {
    if (!panel.open || panel.contains(event?.target as Node | null)) continue;
    panel.open = false;
  }
}
document.addEventListener("click", dismiss);
document.addEventListener("focusin", dismiss);
document.addEventListener("keydown", (e) => {
  const current = panels.find((panel) => panel.open);
  if (current && e.key === "Escape") {
    current.open = false;
    current.querySelector("summary")!.focus();
  }
});
header
  .querySelectorAll("details a")
  .forEach((link) => link.addEventListener("click", () => dismiss()));
addEventListener("pageshow", () => dismiss());
matchMedia("(max-width:760px)").addEventListener("change", () => dismiss());

// Preserve native scrolling and only update the document's progress indicator.
const progress = header.querySelector<HTMLElement>(".read-progress")!;
let scheduled = false;
function updateHeader() {
  scheduled = false;
  const distance = document.documentElement.scrollHeight - innerHeight;
  const fraction =
    distance > 0 ? Math.max(0, Math.min(1, scrollY / distance)) : 0;
  header.toggleAttribute("data-scrolled", scrollY > 12);
  header.toggleAttribute("data-return", scrollY > 160);
  progress.style.transform = `scaleX(${fraction})`;
}
function scheduleHeader() {
  if (!scheduled) {
    scheduled = true;
    requestAnimationFrame(updateHeader);
  }
}
addEventListener("scroll", scheduleHeader, { passive: true });
addEventListener("resize", scheduleHeader);
new ResizeObserver(scheduleHeader).observe(document.body);
updateHeader();

// Hold the tighter framing until the top edge reaches the lower third.
// Keep the first archive project and above-the-fold portrait complete.
const reveals = document.querySelectorAll<HTMLElement>(
  ".founder:not(.full) figure .portrait, .gallery article:not(:first-child) .visual, .notes img",
);
let observer: IntersectionObserver | undefined;
function observeReveals() {
  observer?.disconnect();
  reveals.forEach((item) => item.classList.remove("waiting"));
  if (reduced.matches || !("IntersectionObserver" in window)) return;
  const delay = Math.round(innerHeight * 0.34);
  observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting || entry.boundingClientRect.top < 0) {
          entry.target.classList.remove("waiting");
          observer?.unobserve(entry.target);
        }
      }
    },
    { rootMargin: "0px 0px -" + delay + "px 0px" },
  );
  for (const item of reveals) {
    if (item.getBoundingClientRect().top > innerHeight - delay) {
      item.classList.add("waiting");
      observer.observe(item);
    }
  }
}
let lastWidth = innerWidth;
addEventListener("resize", () => {
  if (lastWidth !== innerWidth) {
    lastWidth = innerWidth;
    observeReveals();
  }
});
reduced.addEventListener("change", observeReveals);
observeReveals();

// A horizontal band of alternate ink. Keep the original words selectable.
const fine = matchMedia("(any-hover:hover) and (any-pointer:fine)");
const titles = document.querySelectorAll<HTMLElement>(
  ".hero h1 span, .line h2, .archive h1, .case h1, .founder :is(h1,h2), .intro :is(h1,h2), .process h2, .close-story :is(h1,h2)",
);
let active: HTMLElement | undefined;
let inkFrame = 0;
function release() {
  cancelAnimationFrame(inkFrame);
  inkFrame = 0;
  active?.classList.remove("inking");
  active = undefined;
}
for (const title of titles) {
  const copy = document.createElement("span");
  copy.className = "ink-copy";
  copy.setAttribute("aria-hidden", "true");
  copy.dataset.words = title.innerText;
  title.classList.add("ink-source");
  title.append(copy);
  let x = 0;
  title.addEventListener("pointermove", (event) => {
    if (!fine.matches || event.pointerType === "touch" || reduced.matches)
      return;
    if (active !== title) release();
    active = title;
    x = event.clientX;
    if (inkFrame) return;
    inkFrame = requestAnimationFrame(() => {
      inkFrame = 0;
      const rect = title.getBoundingClientRect();
      const half = Math.min(180, rect.width * 0.42);
      const center = x - rect.left;
      copy.style.setProperty("--from", Math.max(0, center - half) + "px");
      copy.style.setProperty(
        "--to",
        Math.max(0, rect.width - center - half) + "px",
      );
      title.classList.add("inking");
    });
  });
  title.addEventListener("pointerleave", release);
  title.addEventListener("pointercancel", release);
}
for (const type of ["blur", "resize", "scroll", "pagehide"])
  addEventListener(type, release, { passive: true });
reduced.addEventListener("change", release);
fine.addEventListener("change", release);

// Keyboard traversal may enter a link partly obscured by the fixed bar.
document.addEventListener("focusin", (e) => {
  const target = e.target;
  if (
    !(target instanceof HTMLElement) ||
    !target.matches(
      "a:focus-visible,button:focus-visible,summary:focus-visible",
    ) ||
    header.contains(target) ||
    target.closest("dialog")
  )
    return;
  const top = target.getBoundingClientRect().top;
  if (top < header.offsetHeight + 6)
    target.scrollIntoView({ block: "nearest", behavior: "instant" });
});
