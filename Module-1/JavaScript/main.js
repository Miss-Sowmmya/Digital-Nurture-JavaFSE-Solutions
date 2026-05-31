/* ============================================================
   main.js — Local Community Event Portal
   ============================================================ */


/* ============================================================
   Task 1 – JavaScript Basics & Setup
   ============================================================ */

console.log("Welcome to the Community Portal");

window.addEventListener("load", function () {
  alert("Page is fully loaded!");
});


/* ============================================================
   Task 2 – Syntax, Data Types, and Operators
   ============================================================ */

const eventName = "Music Festival";
const eventDate = "2025-07-15";
let availableSeats = 50;

console.log(`Event: ${eventName} | Date: ${eventDate} | Seats: ${availableSeats}`);

// Simulating a registration — seat goes down
availableSeats--;
console.log(`Seats after one registration: ${availableSeats}`);


/* ============================================================
   Task 3 – Conditionals, Loops, and Error Handling
   ============================================================ */

const events = [
  { name: "Music Festival", date: "2025-07-15", seats: 10, category: "music" },
  { name: "Tech Talk",      date: "2024-01-01", seats: 0,  category: "tech"  },
  { name: "Art Workshop",   date: "2025-08-20", seats: 5,  category: "art"   },
  { name: "Food Fair",      date: "2025-09-05", seats: 20, category: "food"  },
];

const today = new Date();

function displayEvents(eventList) {
  eventList.forEach(function (event) {
    const eventDateObj = new Date(event.date);

    // Only show upcoming events with available seats
    if (eventDateObj >= today && event.seats > 0) {
      console.log(`Showing: ${event.name}`);
    } else {
      console.log(`Hiding: ${event.name} (past or full)`);
    }
  });
}

displayEvents(events);

function registerUser(event) {
  try {
    if (!event) throw new Error("No event provided.");
    if (event.seats <= 0) throw new Error(`"${event.name}" is fully booked.`);

    event.seats--;
    console.log(`Registered for ${event.name}. Seats left: ${event.seats}`);
  } catch (err) {
    console.error("Registration error:", err.message);
  }
}

registerUser(events[0]);
registerUser(events[1]); // fully booked — triggers error


/* ============================================================
   Task 4 – Functions, Scope, Closures, Higher-Order Functions
   ============================================================ */

function addEvent(name, date, seats, category) {
  events.push({ name, date, seats, category });
  console.log(`Event added: ${name}`);
}

function filterEventsByCategory(category, callback) {
  return events.filter(function (event) {
    return callback(event, category);
  });
}

// Closure — tracks total registrations per category
function categoryTracker() {
  const counts = {};

  return function (category) {
    counts[category] = (counts[category] || 0) + 1;
    console.log(`Total registrations for "${category}": ${counts[category]}`);
  };
}

const trackCategory = categoryTracker();
trackCategory("music");
trackCategory("music");
trackCategory("tech");

// Higher-order usage
const musicEvents = filterEventsByCategory("music", function (event, cat) {
  return event.category === cat;
});
console.log("Music events:", musicEvents.map(e => e.name));


/* ============================================================
   Task 5 – Objects and Prototypes
   ============================================================ */

function Event(name, date, seats, category) {
  this.name     = name;
  this.date     = date;
  this.seats    = seats;
  this.category = category;
}

Event.prototype.checkAvailability = function () {
  if (this.seats > 0) {
    console.log(`${this.name} — ${this.seats} seats available.`);
  } else {
    console.log(`${this.name} — fully booked.`);
  }
};

const sampleEvent = new Event("Community Cleanup", "2025-10-01", 30, "community");
sampleEvent.checkAvailability();

// Object.entries
console.log("Event details:");
Object.entries(sampleEvent).forEach(function ([key, value]) {
  console.log(`  ${key}: ${value}`);
});


/* ============================================================
   Task 6 – Arrays and Methods
   ============================================================ */

// Add a new event
events.push({ name: "Jazz Night", date: "2025-11-10", seats: 15, category: "music" });

// Filter only music events
const onlyMusic = events.filter(e => e.category === "music");
console.log("Music events:", onlyMusic.map(e => e.name));

// Map to formatted display cards
const displayCards = events.map(e => `${e.category.toUpperCase()} — ${e.name}`);
console.log("Display cards:", displayCards);


/* ============================================================
   Task 7 – DOM Manipulation
   ============================================================ */

document.addEventListener("DOMContentLoaded", function () {

  const container = document.querySelector("#events");
  if (!container) return;

  // Remove old static content if needed and render fresh cards
  const cardWrapper = document.createElement("div");
  cardWrapper.id = "eventCardsWrapper";

  events.forEach(function (event) {
    const eventDateObj = new Date(event.date);
    if (eventDateObj < today || event.seats <= 0) return;

    const card = document.createElement("div");
    card.className = "eventCard";
    card.innerHTML = `
      <p class="event-title">${event.name}</p>
      <p class="event-meta">${event.date} &nbsp;|&nbsp; ${event.seats} seats left</p>
      <button onclick="handleRegisterClick('${event.name}', this)">Register</button>
      <button onclick="handleCancelClick(this)" style="background:#a0522d; margin-left:8px;">Cancel</button>
    `;

    cardWrapper.appendChild(card);
  });

  container.appendChild(cardWrapper);
});

function handleRegisterClick(name, btn) {
  btn.textContent = "Registered ✓";
  btn.disabled = true;
  btn.style.background = "#4a7c3f";
}

function handleCancelClick(btn) {
  const card = btn.closest(".eventCard");
  const registerBtn = card.querySelector("button");
  registerBtn.textContent = "Register";
  registerBtn.disabled = false;
  registerBtn.style.background = "#5c3317";
}


/* ============================================================
   Task 8 – Event Handling
   ============================================================ */

document.addEventListener("DOMContentLoaded", function () {

  // onchange — filter events by category dropdown
  const categoryFilter = document.getElementById("eventFee");
  if (categoryFilter) {
    categoryFilter.addEventListener("change", function () {
      showFee(this);
    });
  }

  // keydown — quick search by typing event name
  document.addEventListener("keydown", function (e) {
    if (e.key === "/" ) {
      e.preventDefault();
      const nameInput = document.getElementById("fullname");
      if (nameInput) nameInput.focus();
    }
  });

});


/* ============================================================
   Task 9 – Async JS, Promises, Async/Await
   ============================================================ */

// Simulated mock API endpoint using JSONPlaceholder
function fetchEventsPromise() {
  const spinner = document.getElementById("locationOutput");
  if (spinner) spinner.textContent = "Loading events...";

  fetch("https://jsonplaceholder.typicode.com/posts?_limit=3")
    .then(function (response) {
      return response.json();
    })
    .then(function (data) {
      console.log("Fetched events (Promise):", data.map(d => d.title));
      if (spinner) spinner.textContent = "Events loaded.";
    })
    .catch(function (err) {
      console.error("Fetch error:", err.message);
      if (spinner) spinner.textContent = "Failed to load events.";
    });
}

// Async/await version
async function fetchEventsAsync() {
  const spinner = document.getElementById("locationOutput");
  if (spinner) spinner.textContent = "Loading events...";

  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/posts?_limit=3");
    const data = await response.json();
    console.log("Fetched events (Async/Await):", data.map(d => d.title));
    if (spinner) spinner.textContent = "Events loaded successfully.";
  } catch (err) {
    console.error("Async fetch error:", err.message);
    if (spinner) spinner.textContent = "Something went wrong.";
  }
}


/* ============================================================
   Task 10 – Modern JavaScript Features
   ============================================================ */

// Default parameters
function createEvent(name, category = "general", seats = 20) {
  return { name, category, seats };
}

// Destructuring
const { name: evtName, category: evtCategory } = createEvent("Book Club");
console.log(`Created: ${evtName} (${evtCategory})`);

// Spread — clone before filtering so original list is untouched
const eventsClone = [...events];
const filteredClone = eventsClone.filter(e => e.seats > 0);
console.log("Available events (from clone):", filteredClone.map(e => e.name));


/* ============================================================
   Task 11 – Working with Forms
   ============================================================ */

document.addEventListener("DOMContentLoaded", function () {

  const form = document.getElementById("registrationForm");
  if (!form) return;

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    const name     = form.elements["fullname"].value.trim();
    const email    = form.elements["email"].value.trim();
    const date     = form.elements["eventdate"].value;
    const type     = form.elements["eventtype"].value;
    const output   = document.getElementById("confirmationOutput");

    let errors = [];

    if (!name)  errors.push("Name is required.");
    if (!email || !email.includes("@")) errors.push("Valid email is required.");
    if (!date)  errors.push("Please select a date.");
    if (!type)  errors.push("Please choose an event.");

    if (errors.length > 0) {
      output.style.color = "red";
      output.textContent = errors.join(" ");
      return;
    }

    output.style.color = "#4a7c3f";
    output.textContent = `Thanks ${name}! You registered for ${type}.`;
  });

});


/* ============================================================
   Task 12 – AJAX & Fetch API
   ============================================================ */

function submitRegistration() {
  const name  = document.getElementById("fullname")?.value || "Test User";
  const email = document.getElementById("email")?.value    || "test@example.com";
  const type  = document.getElementById("eventtype")?.value || "Music Festival";

  const output = document.getElementById("confirmationOutput");
  if (output) output.textContent = "Submitting...";

  // Simulated delayed response
  setTimeout(function () {
    fetch("https://jsonplaceholder.typicode.com/posts", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, eventType: type })
    })
      .then(res => res.json())
      .then(function (data) {
        console.log("Server response:", data);
        if (output) {
          output.style.color = "#4a7c3f";
          output.textContent = `Registration submitted! Confirmation ID: ${data.id}`;
        }
      })
      .catch(function () {
        if (output) {
          output.style.color = "red";
          output.textContent = "Submission failed. Please try again.";
        }
      });
  }, 1000);
}


/* ============================================================
   Task 13 – Debugging and Testing
   ============================================================ */

// Intentional logging for DevTools inspection
function debugRegistration() {
  console.group("Registration Debug");

  const name  = document.getElementById("fullname")?.value;
  const email = document.getElementById("email")?.value;
  const type  = document.getElementById("eventtype")?.value;

  console.log("Name:", name);
  console.log("Email:", email);
  console.log("Event Type:", type);

  const payload = { name, email, type };
  console.log("Payload to send:", payload);

  // Check what fetch would send
  console.log("Fetch body:", JSON.stringify(payload));

  console.groupEnd();
}

// Attach to form for debugging — remove in production
document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("registrationForm");
  if (form) {
    form.addEventListener("submit", debugRegistration);
  }
});


/* ============================================================
   Task 14 – jQuery and JS Frameworks
   ============================================================ */

/* jQuery is loaded via CDN in HTML:
   <script src="https://code.jquery.com/jquery-3.7.1.min.js"></script>

   jQuery usage below runs only if jQuery is available.
*/

document.addEventListener("DOMContentLoaded", function () {

  if (typeof $ === "undefined") {
    console.warn("jQuery not loaded. Skipping jQuery tasks.");
    return;
  }

  // Click handler using jQuery
  $("#registrationForm button[type='submit']").click(function () {
    console.log("jQuery: Register button clicked.");
  });

  // Fade in event cards
  $(".eventCard").hide().fadeIn(800);

  // Fade out on cancel
  $(document).on("click", ".eventCard button:last-child", function () {
    $(this).closest(".eventCard").fadeOut(400);
  });

  console.log(
    "jQuery loaded. Note: For larger projects, consider React or Vue — " +
    "they offer component-based structure, state management, and better scalability."
  );

});


/* ============================================================
   Shared Functions — used across tasks and HTML event handlers
   ============================================================ */

// Task 5 / 6 — phone validation (Task 6 in HTML)
function validatePhone(input) {
  const err = document.getElementById("phoneError");
  if (!/^\d{10}$/.test(input.value)) {
    err.textContent = "Enter a valid 10-digit number.";
  } else {
    err.textContent = "";
  }
}

// Task 6 — show event fee
function showFee(select) {
  const fee = select.value;
  const display = document.getElementById("feeDisplay");
  if (fee === "FREE") {
    display.textContent = "Music Festival is FREE!";
  } else if (fee) {
    display.textContent = `Event Fee: ₹${fee}`;
  } else {
    display.textContent = "";
  }
}

// Task 6 — enlarge image on double click
function enlargeImage(img) {
  img.style.width = img.style.width === "700px" ? "250px" : "700px";
}

// Task 6 — character counter
function countChars(textarea) {
  document.getElementById("charCount").textContent =
    textarea.value.length + " characters";
}

// Task 8 — save preference
function savePreference(value) {
  localStorage.setItem("preferredEvent", value);
  document.getElementById("prefStatus").textContent = "Preference saved!";
}

// Task 8 — clear preferences
function clearPreferences() {
  localStorage.clear();
  sessionStorage.clear();
  document.getElementById("prefStatus").textContent = "Preferences cleared.";
}

// Task 9 — geolocation
function findNearbyEvents() {
  const output = document.getElementById("locationOutput");

  navigator.geolocation.getCurrentPosition(
    function (position) {
      output.textContent =
        "Latitude: " + position.coords.latitude.toFixed(4) +
        " | Longitude: " + position.coords.longitude.toFixed(4);
    },
    function (error) {
      output.textContent =
        error.code === 1 ? "Permission denied." : "Location unavailable.";
    },
    { enableHighAccuracy: true, timeout: 8000 }
  );
}

// Task 8 — load saved preference on page start
document.addEventListener("DOMContentLoaded", function () {
  const saved = localStorage.getItem("preferredEvent");
  if (saved) {
    const sel = document.getElementById("prefEvent");
    if (sel) sel.value = saved;
  }
});

// Task 7 — warn before leaving with unsaved data
window.onbeforeunload = function () {
  const msg = document.getElementById("message")?.value;
  if (msg && msg.trim().length > 0) return "You have unsaved data.";
};