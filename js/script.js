// Lets the CSS know JavaScript is available (used by the mobile menu)
document.documentElement.classList.add("js");

// Mobile navigation
const menuButton = document.querySelector(".menu-button");
const menu = document.querySelector(".menu");

function setMenu(open) {
  menu.classList.toggle("is-open", open);
  menuButton.setAttribute("aria-expanded", String(open));
  menuButton.setAttribute("aria-label", open ? "Close menu" : "Open menu");
}

menuButton.addEventListener("click", () => {
  setMenu(menuButton.getAttribute("aria-expanded") !== "true");
});
menu.addEventListener("click", (event) => {
  if (event.target.closest("a")) setMenu(false);
});
document.addEventListener("click", (event) => {
  if (!event.target.closest(".nav")) setMenu(false);
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menu.classList.contains("is-open")) {
    setMenu(false);
    menuButton.focus();
  }
});

// Highlight the navigation link of the section currently on screen
const links = [...menu.querySelectorAll("a")];
const sections = links.map((link) => document.querySelector(link.hash));

function updateActiveLink() {
  let active = 0;
  sections.forEach((section, index) => {
    if (section.getBoundingClientRect().top <= window.innerHeight * 0.4) active = index;
  });
  const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
  if (atBottom) active = sections.length - 1;

  links.forEach((link, index) => {
    if (index === active) {
      link.setAttribute("aria-current", "true");
    } else {
      link.removeAttribute("aria-current");
    }
  });
}
window.addEventListener("scroll", updateActiveLink, { passive: true });
window.addEventListener("resize", updateActiveLink);
updateActiveLink();

// Project detail dialogs
document.querySelectorAll("[data-dialog]").forEach((button) => {
  const dialog = document.getElementById(button.dataset.dialog);
  button.addEventListener("click", () => dialog.showModal());
  // Clicking the dimmed backdrop closes the dialog
  dialog.addEventListener("click", (event) => {
    const box = dialog.getBoundingClientRect();
    const outside = event.clientX < box.left || event.clientX > box.right ||
      event.clientY < box.top || event.clientY > box.bottom;
    if (event.target === dialog && outside) dialog.close();
  });
});

// Copy email address
const copyButton = document.querySelector("[data-copy]");
const copyStatus = document.querySelector(".status");

copyButton.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(copyButton.dataset.copy);
    copyStatus.textContent = "Email address copied.";
  } catch {
    copyStatus.textContent = "Couldn't copy. Please select the address above instead.";
  }
});

// Footer year
document.getElementById("year").textContent = new Date().getFullYear();
