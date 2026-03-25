const pages = Array.from({ length: 14 }, (_, index) => ({
  src: `assets/book/魚とかえる_${String(index + 1).padStart(3, "0")}.png`,
  alt: `Leaf Journey page ${index + 1}`,
}));

const pageStack = document.getElementById("pageStack");
const pageLabel = document.getElementById("bookPageLabel");
const prevButton = document.getElementById("bookPrev");
const nextButton = document.getElementById("bookNext");
const resetButton = document.getElementById("bookReset");

let currentPage = 0;

function stateForIndex(index) {
  if (index < currentPage) return "prev";
  if (index === currentPage) return "current";
  if (index === currentPage + 1) return "next";
  return "after";
}

function renderBook() {
  pageStack.innerHTML = "";

  for (let index = pages.length - 1; index >= 0; index -= 1) {
    const page = pages[index];
    const sheet = document.createElement("article");
    sheet.className = `page-sheet ${stateForIndex(index)}`;

    const face = document.createElement("div");
    face.className = "page-face";

    const img = document.createElement("img");
    img.src = page.src;
    img.alt = page.alt;

    face.appendChild(img);
    sheet.appendChild(face);

    if (index === currentPage) {
      face.addEventListener("click", () => {
        if (currentPage < pages.length - 1) {
          currentPage += 1;
          renderBook();
        }
      });
    }

    pageStack.appendChild(sheet);
  }

  pageLabel.textContent = `${currentPage + 1} / ${pages.length}`;
  prevButton.disabled = currentPage === 0;
  nextButton.disabled = currentPage === pages.length - 1;
}

prevButton.addEventListener("click", () => {
  if (currentPage > 0) {
    currentPage -= 1;
    renderBook();
  }
});

nextButton.addEventListener("click", () => {
  if (currentPage < pages.length - 1) {
    currentPage += 1;
    renderBook();
  }
});

resetButton.addEventListener("click", () => {
  currentPage = 0;
  renderBook();
});

renderBook();
