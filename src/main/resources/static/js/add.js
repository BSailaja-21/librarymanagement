const apiUrl = "http://localhost:8082/api/book";
const form = document.getElementById("add-form");
const addButton = document.getElementById("addBook");

addButton.addEventListener("click", async () => {
  // Gather inputs
  const title = document.getElementById("title").value.trim();
  const author = document.getElementById("author").value.trim();
  const category = document.getElementById("category").value.trim();
  const available = document.getElementById("available").value.trim();

  // Optional: validate
  if (!title || !author || !category || available === "") {
    alert("Please fill in all fields.");
    return;
  }

  const book = { title, author, category, available };

  try {
    const res = await fetch(apiUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(book),
    });

    if (res.ok) {
      alert("Book added successfully!");
      form.reset(); // Reset the input fields
    } else {
      const errText = await res.text();
      alert(`Failed to add book. Status: ${res.status}. Message: ${errText}`);
    }
  } catch (err) {
    console.error("Network error:", err);
    alert("Network error: could not reach the server.");
  }
});
