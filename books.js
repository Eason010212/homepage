const books = document.querySelectorAll(".bookshelf .book");
let preview = null;

function showBook(book) {
  preview?.classList.remove("is-open");
  preview = book;
  preview?.classList.add("is-open");
}

for (const book of books) {
  let touch = false;
  book.addEventListener("pointerenter", event => {
    if (event.pointerType === "mouse") showBook(book);
  });
  book.addEventListener("pointerleave", event => {
    if (event.pointerType === "mouse" && preview === book) showBook(null);
  });
  book.addEventListener("pointerdown", event => {
    touch = event.pointerType !== "mouse";
  });
  book.addEventListener("click", event => {
    if (touch && event.detail && preview !== book) {
      event.preventDefault();
      showBook(book);
    }
  });
}
document.addEventListener("pointerdown", event => {
  if (!event.target.closest(".book")) showBook(null);
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape") showBook(null);
});
