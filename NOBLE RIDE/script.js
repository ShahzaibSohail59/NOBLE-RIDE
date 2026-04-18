/* ── 1. CAR DATA ──────────────────────────────────────
       An array of objects. Each object = one car.
       Easy to add more cars by adding more objects! */
const cars = [
  {
    name: "Porsche 911",
    model: "Carrera 4S — 2024",
    badge: "Sport",
    category: "sport",
    price: 450,
    seats: 2,
    transmission: "Auto",
    fuel: "Petrol",
    image:
      "https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?w=600&q=80",
  },
  {
    name: "Mercedes S-Class",
    model: "S500 AMG Line — 2024",
    badge: "Sedan",
    category: "sedan",
    price: 380,
    seats: 5,
    transmission: "Auto",
    fuel: "Petrol",
    image:
      "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?w=600&q=80",
  },
  {
    name: "Range Rover",
    model: "Sport HSE — 2024",
    badge: "SUV",
    category: "suv",
    price: 420,
    seats: 7,
    transmission: "Auto",
    fuel: "Diesel",
    image:
      "https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=600&q=80",
  },
  {
    name: "BMW M5",
    model: "Competition — 2024",
    badge: "Sport",
    category: "sport",
    price: 480,
    seats: 5,
    transmission: "Auto",
    fuel: "Petrol",
    image:
      "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=600&q=80",
  },
  {
    name: "Bentley Bentayga",
    model: "V8 — 2024",
    badge: "SUV",
    category: "suv",
    price: 750,
    seats: 5,
    transmission: "Auto",
    fuel: "Petrol",
    image:
      "https://images.unsplash.com/photo-1709245647374-a6ecf222ab8a?q=80&w=779&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    name: "Audi A8",
    model: "L 60 TFSI — 2024",
    badge: "Sedan",
    category: "sedan",
    price: 350,
    seats: 5,
    transmission: "Auto",
    fuel: "Hybrid",
    image:
      "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=600&q=80",
  },
];

/* ── 2. RENDER CARS ───────────────────────────────────
       This function builds car cards and puts them on the page */
function renderCars(filter = "all") {
  const grid = document.getElementById("carsGrid");
  grid.innerHTML = ""; // clear the grid first

  // Loop through cars array
  cars.forEach((car) => {
    // If filter is 'all', show every car.
    // Otherwise only show cars matching the category.
    if (filter !== "all" && car.category !== filter) return;

    // Build the HTML for one car card
    const card = `
          <div class="car-card reveal">
            <img src="${car.image}" alt="${car.name}" class="car-image" />

            <div class="car-info">
              <div class="car-badge">${car.badge}</div>
              <div class="car-name">${car.name}</div>
              <div class="car-model">${car.model}</div>

              <div class="car-features">
                <div class="feature">
                  <span class="feature-icon">👤</span> ${car.seats} Seats
                </div>
                <div class="feature">
                  <span class="feature-icon">⚙️</span> ${car.transmission}
                </div>
                <div class="feature">
                  <span class="feature-icon">⛽</span> ${car.fuel}
                </div>
              </div>

              <div class="car-footer">
                <div class="car-price">
                  Per Day
                  <span>$${car.price}</span>
                </div>
                <button class="rent-btn" onclick="openModal('${car.name}')">
                  Rent Now →
                </button>
              </div>

            </div>
          </div>
        `;

    // Add the card to the grid
    grid.innerHTML += card;
  });

  // Re-run the scroll animation observer after rendering
  observeReveal();
}

/* ── 3. FILTER CARS ───────────────────────────────────
       Called when user clicks a filter button */
function filterCars(category, btn) {
  // Update active button styling
  document
    .querySelectorAll(".filter-btn")
    .forEach((b) => b.classList.remove("active"));
  btn.classList.add("active");

  // Re-render cars with new filter
  renderCars(category);
}

/* ── 4. MODAL ─────────────────────────────────────────
       Open and close the booking popup */
function openModal(carName) {
  document.getElementById("modalCarName").textContent = "Book " + carName;
  document.getElementById("modalOverlay").classList.add("open");
}

function closeModal() {
  document.getElementById("modalOverlay").classList.remove("open");
}

function confirmBooking() {
  closeModal();
  alert("✅ Reservation confirmed! We will contact you shortly.");
}

// Close modal if user clicks the dark overlay
document.getElementById("modalOverlay").addEventListener("click", function (e) {
  if (e.target === this) closeModal();
});

/* ── 5. MOBILE MENU ───────────────────────────────────*/
function openMenu() {
  document.getElementById("mobileMenu").classList.add("open");
}
function closeMenu() {
  document.getElementById("mobileMenu").classList.remove("open");
}

/* ── 6. NAVBAR — changes style on scroll ──────────────*/
window.addEventListener("scroll", function () {
  const nav = document.getElementById("navbar");
  if (window.scrollY > 60) {
    nav.classList.add("scrolled");
  } else {
    nav.classList.remove("scrolled");
  }
});

/* ── 7. SCROLL REVEAL ANIMATION ──────────────────────
       Elements with class "reveal" fade in when they
       enter the viewport. Uses IntersectionObserver API. */
function observeReveal() {
  const observer = new IntersectionObserver(
    function (entries) {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
        }
      });
    },
    { threshold: 0.1 },
  ); // triggers when 10% of element is visible

  // Watch every element with class "reveal"
  document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
}

/* ── INITIALIZE ───────────────────────────────────────
       Run on page load */
renderCars(); // render all cars
observeReveal(); // start scroll animations
