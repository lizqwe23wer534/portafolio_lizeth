const toggleTheme = document.getElementById("toggleTheme");
const body = document.body;
const modal = document.getElementById("modal");
const modalTitle = document.getElementById("modalTitle");
const modalText = document.getElementById("modalText");
const closeModal = document.getElementById("closeModal");
const scrollTopBtn = document.getElementById("scrollTop");

const savedTheme = localStorage.getItem("theme");
if (savedTheme === "light") {
  body.classList.add("light");
  toggleTheme.textContent = "☀️";
}

toggleTheme.addEventListener("click", () => {
  body.classList.toggle("light");

  if (body.classList.contains("light")) {
    localStorage.setItem("theme", "light");
    toggleTheme.textContent = "☀️";
  } else {
    localStorage.setItem("theme", "dark");
    toggleTheme.textContent = "🌙";
  }
});

const revealElements = document.querySelectorAll(".reveal");

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("active");
    }
  });
}, {
  threshold: 0.15
});

revealElements.forEach((el) => observer.observe(el));

const modalButtons = document.querySelectorAll(".open-modal");

modalButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const title = button.getAttribute("data-title");
    const text = button.getAttribute("data-text");

    modalTitle.textContent = title;
    modalText.textContent = text;
    modal.classList.add("show");
  });
});

closeModal.addEventListener("click", () => {
  modal.classList.remove("show");
});

modal.addEventListener("click", (e) => {
  if (e.target === modal) {
    modal.classList.remove("show");
  }
});

window.addEventListener("scroll", () => {
  if (window.scrollY > 300) {
    scrollTopBtn.classList.add("show");
  } else {
    scrollTopBtn.classList.remove("show");
  }
});

scrollTopBtn.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});