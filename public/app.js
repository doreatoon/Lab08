async function loadBooks(query = "") {
    const url = query ? `/books/search?name=${encodeURIComponent(query)}` : "/books";
    const res = await fetch(url); // [cite: 574, 703]
    const books = await res.json();
    
    const el = document.getElementById("book-list");
    el.innerHTML = books.map(b => `
        <div class="book-item">
            <span>${b.bookNo}. ${b.bookName}</span>
            <button onclick="removeBook(${b.bookNo})">Delete</button>
        </div>
    `).join("");
}

async function removeBook(id) {
    if (confirm("Delete this book?")) {
        await fetch(`/books/${id}`, { method: "DELETE" }); // [cite: 818]
        loadBooks(document.getElementById("searchInput").value);
    }
}

document.getElementById("searchInput").addEventListener("input", (e) => {
    loadBooks(e.target.value); // [cite: 819]
});

window.addEventListener("DOMContentLoaded", () => loadBooks());