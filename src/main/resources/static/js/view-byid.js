const apiUrl = "http://localhost:8082/api/book";

async function findBook() {
  const id = document.getElementById("search-id").value;
  const resultDiv = document.getElementById("result");
  
  resultDiv.innerHTML = ""; // clear previous content

  if (!id) {
    resultDiv.textContent = "Please enter a Book ID.";
    return;
  }

  try {
    const res = await fetch(`${apiUrl}/${id}`);
    if (!res.ok) {
      resultDiv.textContent = "Book Not Found";
      return;
    }

    const book = await res.json();

    // Create card container
    const card = document.createElement("div");
    card.classList.add("card");

    // Title element
    const title = document.createElement("h2");
    title.textContent = book.title;
    card.appendChild(title);

    // Helper to append fields
    const appendField = (labelText, value) => {
      const p = document.createElement("p");
      const label = document.createElement("span");
      label.classList.add("label");
      label.textContent = `${labelText}: `;
      p.appendChild(label);
      p.appendChild(document.createTextNode(value));
      card.appendChild(p);
    };

    appendField("Author", book.author);
    appendField("Category", book.category);
    appendField("Available", book.available);

    resultDiv.appendChild(card);

  } catch (error) {
    console.error("Fetch error:", error);
    resultDiv.textContent = "Network error: Unable to fetch book data.";
  }
}

document.getElementById("findBtn").addEventListener("click", findBook);
