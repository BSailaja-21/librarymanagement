document.addEventListener('DOMContentLoaded', () => {
      const input = document.getElementById('searchInput');
      const suggestionsDiv = document.getElementById('suggestions');

      input.addEventListener('input', async () => {
        const q = input.value.trim();
        suggestionsDiv.innerHTML = '';
        if (q.length < 2) return;

        try {
          const res = await fetch(`http://localhost:8082/api/books/search?title=${encodeURIComponent(q)}`);
          if (!res.ok) return;
          const list = await res.json(); // expect array [{id, title}, ...]
          list.slice(0,8).forEach(book => {
            const item = document.createElement('div');
            item.textContent = book.title;
            item.addEventListener('click', () => {
              input.value = book.title;
              suggestionsDiv.innerHTML = '';
              loadBookDetail(book.id);
            });
            suggestionsDiv.appendChild(item);
          });
        } catch(err) {
          console.error(err);
        }
      });

      document.addEventListener('click', e => {
        if (!input.contains(e.target)) suggestionsDiv.innerHTML = '';
      });
    });

    function loadBookDetail(id) {
      document.getElementById('content-frame').src = `viewbooksbyid.html?id=${id}`;
    }

    function loadPage(event, page) {
      event.preventDefault();
      document.getElementById('content-frame').src = page;
      document.querySelectorAll('.nav-links a').forEach(a => a.classList.remove('active'));
      event.target.classList.add('active');
    }

    function toggleNav() {
      const nav = document.getElementById('navbar');
      nav.classList.toggle('expanded');
    }