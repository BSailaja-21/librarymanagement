const apiUrl = "http://localhost:8082/api/book";

async function loadBooks() {
  try {
    const res = await fetch(apiUrl);
    const books = await res.json();

    const list = document.getElementById("book-list");
    list.innerHTML = "";

    books.forEach(b => {
      const div = document.createElement("div");
      div.className = "book-card";
      div.innerHTML = `
        <h2>${b.title}</h2>
        <div class="book-details">
		<p><strong>Author:</strong> ${b.author}</p>
          <p><strong>Author:</strong> ${b.author}</p>
          <p><strong>Category:</strong> ${b.category}</p>
          <p><strong>Available:</strong> ${b.available}</p>
        </div>
      `;
      list.appendChild(div);
    });
  } catch (error) {
    console.error("❌ Failed to load books:", error);
  }
}

document.addEventListener("DOMContentLoaded", loadBooks);
