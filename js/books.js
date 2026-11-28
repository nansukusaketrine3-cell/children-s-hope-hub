
// CHILDREN'S HOPE HUB
// Open Library book search API

const searchForm = document.querySelector("#book-search-form");
const searchInput = document.querySelector("#book-search");
const searchButton = document.querySelector("#search-button");
const bookResults = document.querySelector("#book-results");
const searchStatus = document.querySelector("#search-status");

const OPEN_LIBRARY_URL = "https://openlibrary.org/search.json";

async function searchBooks(searchTerm) {
  searchStatus.textContent = "Searching for books...";
  bookResults.replaceChildren();
  searchButton.disabled = true;

  try {
    const url = new URL(OPEN_LIBRARY_URL);
    url.searchParams.set("q", searchTerm);
    url.searchParams.set("limit", "12");
    url.searchParams.set("fields", "key,title,author_name,first_publish_year,cover_i");

    const response = await fetch(url);

    if (!response.ok) {
      throw new Error("Unable to retrieve books. Please try again.");
    }

    const data = await response.json();

    if (!data.docs || data.docs.length === 0) {
      searchStatus.textContent =
        "No books were found. Try another search term.";
      return;
    }

    displayBooks(data.docs);
    searchStatus.textContent =
      `Found ${data.docs.length} books matching "${searchTerm}".`;

  } catch (error) {
    console.error("Book search error:", error);
    searchStatus.textContent =
      "Sorry, we could not load the books. Check your internet connection and try again.";
  } finally {
    searchButton.disabled = false;
  }
}

function displayBooks(books) {
  bookResults.replaceChildren();

  books.forEach((book) => {
    const card = document.createElement("article");
    card.classList.add("book-card");

    const cover = document.createElement("img");
    cover.classList.add("book-cover");
    cover.alt = `Cover of ${book.title || "book"}`;
    cover.loading = "lazy";

    if (Number.isInteger(book.cover_i) && book.cover_i > 0) {
      cover.src = `https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`;
    } else {
      cover.src = "https://placehold.co/180x240/f4f4f4/236465?text=Book";
    }

    const details = document.createElement("div");
    details.classList.add("book-details");

    const title = document.createElement("h3");
    title.textContent = book.title || "Untitled book";

    const author = document.createElement("p");
    author.textContent = book.author_name?.length
      ? `Author: ${book.author_name.slice(0, 2).join(", ")}`
      : "Author information unavailable";

    const year = document.createElement("p");
    year.textContent = book.first_publish_year
      ? `First published: ${book.first_publish_year}`
      : "Publication year unavailable";

    details.append(title, author, year);

    if (typeof book.key === "string" &&
        /^\/works\/OL\d+W$/.test(book.key)) {
      const link = document.createElement("a");
      link.href = `https://openlibrary.org${book.key}`;
      link.textContent = "View book details →";
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.classList.add("book-link");
      details.append(link);
    }

    card.append(cover, details);
    bookResults.append(card);
  });
}

// Listen for the search form submission
if (searchForm) {
  searchForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const searchTerm = searchInput.value.trim();

    if (searchTerm.length < 2) {
      searchStatus.textContent =
        "Please enter at least two characters.";
      return;
    }

    searchBooks(searchTerm);
  });
}
