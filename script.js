/* ============================================================
   Book Haven — FINAL SCRIPT (WITH WEB STORAGE)
   ============================================================ */

document.addEventListener("DOMContentLoaded", function () {

  /* =========================
     STORAGE UTILITIES
     ========================= */

  function getCart() {
    return JSON.parse(sessionStorage.getItem("cart")) || [];
  }

  function saveCart(cart) {
    sessionStorage.setItem("cart", JSON.stringify(cart));
  }

  /* =========================
     GLOBAL FUNCTIONS
     ========================= */

  function subscribeAlert() {
    alert("Thank you for subscribing.");
  }

  function addToCart(book) {
    let cart = getCart();
    cart.push(book);
    saveCart(cart);
    alert(book.title + " added to cart");
  }

  function clearCart() {
    sessionStorage.removeItem("cart");
    alert("Cart cleared");
    displayCart();
  }

  function processOrder() {
    sessionStorage.removeItem("cart");
    alert("Order processed successfully");
    displayCart();
  }

  /* =========================
     GALLERY PAGE
     ========================= */

  const books = [
    { id:1, title:"The Midnight Library", author:"Matt Haig", genre:"Fiction", price:"$14.99", color:"c1", desc:"Between life and death there is a library." },
    { id:2, title:"Atomic Habits", author:"James Clear", genre:"Self-Help", price:"$16.99", color:"c2", desc:"Tiny habits, big results." },
    { id:3, title:"Piranesi", author:"Susanna Clarke", genre:"Fantasy", price:"$13.99", color:"c3", desc:"A mysterious infinite house." },
    { id:4, title:"Project Hail Mary", author:"Andy Weir", genre:"Sci-Fi", price:"$15.99", color:"c4", desc:"Save Earth mission." }
  ];

  let currentGenre = "All";
  let currentSearch = "";

  function renderBooks() {
    const grid = document.getElementById("bookGrid");
    if (!grid) return;

    const filtered = books.filter(b => {
      return (currentGenre === "All" || b.genre === currentGenre) &&
        (b.title.toLowerCase().includes(currentSearch.toLowerCase()) ||
         b.author.toLowerCase().includes(currentSearch.toLowerCase()));
    });

    grid.innerHTML = filtered.map(b => `
      <div class="gallery-book-card" data-id="${b.id}">
        <div class="book-cover ${b.color}"></div>
        <div class="book-title-gallery">${b.title}</div>
        <div class="book-author-gallery">${b.author}</div>
        <div class="book-footer-gallery">
          <span class="book-price">${b.price}</span>
          <button class="btn btn-outline btn-small add-btn">Add</button>
        </div>
      </div>
    `).join("");

    // open modal
    document.querySelectorAll(".gallery-book-card").forEach(card => {
      card.addEventListener("click", function () {
        openModal(parseInt(this.dataset.id));
      });
    });

    // add to cart
    document.querySelectorAll(".add-btn").forEach((btn, index) => {
      btn.addEventListener("click", function (e) {
        e.stopPropagation();
        addToCart(filtered[index]);
      });
    });
  }

  function openModal(id) {
    const b = books.find(x => x.id === id);
    if (!b) return;

    document.getElementById("modalTitle").textContent = b.title;
    document.getElementById("modalAuthor").textContent = b.author;
    document.getElementById("modalPrice").textContent = b.price;
    document.getElementById("modalDesc").textContent = b.desc;

    document.getElementById("modal").classList.add("open");
  }

  function closeModal() {
    document.getElementById("modal").classList.remove("open");
  }

  /* =========================
     CART DISPLAY
     ========================= */

  function displayCart() {
    const cart = getCart();
    const container = document.getElementById("cartItems");
    if (!container) return;

    if (cart.length === 0) {
      container.innerHTML = "<p>Your cart is empty.</p>";
      return;
    }

    container.innerHTML = cart.map(item => `
      <div>
        <strong>${item.title}</strong> - ${item.price}
      </div>
    `).join("");
  }

  function openCart() {
    document.getElementById("cartModal").classList.add("open");
    displayCart();
  }

  /* =========================
     EVENTS PAGE
     ========================= */

  if (document.getElementById("eventsGrid")) {
    document.getElementById("eventsGrid").innerHTML =
      "<p>Events loaded successfully ✔</p>";
  }

  /* =========================
     CONTACT FORM (localStorage)
     ========================= */

  const form = document.getElementById("contactForm");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();

      const data = {
        name: document.getElementById("name").value,
        email: document.getElementById("email").value,
        subject: document.getElementById("subject").value,
        message: document.getElementById("message").value
      };

      localStorage.setItem("customerOrder", JSON.stringify(data));

      alert("Message saved successfully!");
      form.reset();
    });
  }

  /* =========================
     EVENT LISTENERS
     ========================= */

  const searchInput = document.getElementById("searchInput");
  if (searchInput) {
    searchInput.addEventListener("input", function (e) {
      currentSearch = e.target.value;
      renderBooks();
    });
  }

  document.querySelectorAll("[data-genre]").forEach(btn => {
    btn.addEventListener("click", function () {
      document.querySelectorAll("[data-genre]").forEach(b => b.classList.remove("active"));
      this.classList.add("active");
      currentGenre = this.dataset.genre;
      renderBooks();
    });
  });

  document.querySelectorAll(".btn-danger").forEach(btn => {
    btn.addEventListener("click", clearCart);
  });

  document.querySelectorAll(".btn-success").forEach(btn => {
    btn.addEventListener("click", processOrder);
  });

  document.querySelectorAll(".footer-subscribe button").forEach(btn => {
    btn.addEventListener("click", subscribeAlert);
  });

  /* =========================
     INIT
     ========================= */

  if (document.getElementById("bookGrid")) {
    renderBooks();
  }

  // expose globally (for HTML buttons)
  window.openCart = openCart;
  window.clearCart = clearCart;
  window.processOrder = processOrder;

});