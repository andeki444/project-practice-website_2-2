let currentPage = 0;
let book = null;

const titleElement =
    document.getElementById("book-title");

const textElement =
    document.getElementById("page-text");

const counterElement =
    document.getElementById("page-counter");

const prevBtn =
    document.getElementById("prev-btn");

const nextBtn =
    document.getElementById("next-btn");

async function loadBook() {

    const response =
        await fetch("books/book.json");

    book = await response.json();

    titleElement.textContent = book.title;

    renderPage();
}

function renderPage() {

    textElement.textContent =
        book.pages[currentPage];

    counterElement.textContent =
        `${currentPage + 1} / ${book.pages.length}`;

    prevBtn.disabled =
        currentPage === 0;

    nextBtn.disabled =
        currentPage === book.pages.length - 1;
}

nextBtn.addEventListener("click", () => {

    if (currentPage < book.pages.length - 1) {

        currentPage++;

        renderPage();
    }
});

prevBtn.addEventListener("click", () => {

    if (currentPage > 0) {

        currentPage--;

        renderPage();
    }
});

loadBook();