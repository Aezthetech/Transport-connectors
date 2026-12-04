// Sample data for the project. Replace with your real saccos, fares and times.
const matatus = [
  { id: 1,  sacco: "2NK Sacco",       to: "Nyeri",    fare: 700,  type: "Manual",   times: ["06:00", "09:00", "13:00", "17:00"] },
  { id: 2,  sacco: "North Rift",      to: "Nyeri",    fare: 800,  type: "Electric", times: ["07:30", "12:30", "18:00"] },
  { id: 3,  sacco: "2NK Sacco",       to: "Karatina", fare: 650,  type: "Manual",   times: ["06:30", "10:00", "14:30"] },
  { id: 4,  sacco: "Nanyuki Cab",     to: "Nanyuki",  fare: 800,  type: "Manual",   times: ["05:45", "08:30", "12:00", "16:00"] },
  { id: 5,  sacco: "Nanyuki Cab",     to: "Nanyuki",  fare: 950,  type: "Electric", times: ["09:00", "15:00"] },
  { id: 6,  sacco: "North Rift",      to: "Nakuru",   fare: 500,  type: "Manual",   times: ["06:00", "08:00", "11:00", "14:00", "18:30"] },
  { id: 7,  sacco: "North Rift",      to: "Naivasha", fare: 400,  type: "Manual",   times: ["07:00", "10:30", "15:30"] },
  { id: 8,  sacco: "North Rift",      to: "Eldoret",  fare: 1200, type: "Electric", times: ["07:00", "13:00", "20:00"] },
  { id: 9,  sacco: "2NK Sacco",       to: "Eldoret",  fare: 1000, type: "Manual",   times: ["06:30", "21:00"] },
  { id: 10, sacco: "North Rift",      to: "Kitale",   fare: 1300, type: "Manual",   times: ["06:00", "19:00"] }
];

const $ = (id) => document.getElementById(id);
const searchBox = $("search");
const timeFilter = $("filter-time");
const fareFilter = $("filter-fare");
const typeFilter = $("filter-type");
const results = $("results");
const count = $("count");

function periodOf(time) {
  const hour = parseInt(time.split(":")[0], 10);
  if (hour < 12) return "Morning";
  if (hour < 17) return "Afternoon";
  return "Evening";
}

function formatKes(n) {
  return "KES " + n.toLocaleString("en-KE");
}

function matches(m) {
  const q = searchBox.value.trim().toLowerCase();
  if (q && !(m.to + " " + m.sacco + " " + m.type).toLowerCase().includes(q)) return false;
  if (timeFilter.value && !m.times.some((t) => periodOf(t) === timeFilter.value)) return false;
  if (fareFilter.value && m.fare > Number(fareFilter.value)) return false;
  if (typeFilter.value && m.type !== typeFilter.value) return false;
  return true;
}

function render() {
  const list = matatus.filter(matches).sort((a, b) => a.fare - b.fare);
  results.innerHTML = "";
  count.textContent = list.length + (list.length === 1 ? " matatu found" : " matatus found");

  if (list.length === 0) {
    const p = document.createElement("p");
    p.className = "empty";
    p.textContent = "No matatus match your search. Try another town or clear the filters.";
    results.appendChild(p);
    return;
  }

  list.forEach((m) => {
    const card = document.createElement("article");
    card.className = "result";

    const info = document.createElement("div");
    const title = document.createElement("h4");
    title.textContent = "Nairobi to " + m.to;
    const meta = document.createElement("p");
    meta.className = "meta";
    meta.textContent = m.sacco + " - " + m.type + " bus";
    const times = document.createElement("div");
    times.className = "times";
    m.times.forEach((t) => {
      const chip = document.createElement("span");
      chip.textContent = t;
      times.appendChild(chip);
    });
    info.append(title, meta, times);

    const fare = document.createElement("div");
    fare.className = "fare";
    const price = document.createElement("strong");
    price.textContent = formatKes(m.fare);
    const book = document.createElement("button");
    book.type = "button";
    book.textContent = "Book";
    book.addEventListener("click", () => openBooking(m));
    fare.append(price, book);

    card.append(info, fare);
    results.appendChild(card);
  });
}

// ----- Booking -----
const booking = $("booking");
const form = $("booking-form");
const confirmation = $("confirmation");
let selected = null;

function openBooking(m) {
  selected = m;
  $("booking-info").textContent =
    m.sacco + ", Nairobi to " + m.to + " (" + m.type + " bus) - " + formatKes(m.fare) + " per seat";
  const timeSelect = $("b-time");
  timeSelect.innerHTML = "";
  m.times.forEach((t) => {
    const opt = document.createElement("option");
    opt.value = t;
    opt.textContent = t;
    timeSelect.appendChild(opt);
  });
  form.hidden = false;
  confirmation.hidden = true;
  booking.hidden = false;
  booking.scrollIntoView({ behavior: "smooth", block: "start" });
  $("b-name").focus({ preventScroll: true });
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const seats = Number($("b-seats").value);
  const ref = "TC" + Math.floor(100000 + Math.random() * 900000);
  confirmation.innerHTML = "";

  const heading = document.createElement("strong");
  heading.textContent = "Booking confirmed. Reference: " + ref;
  const details = document.createElement("p");
  details.textContent =
    $("b-name").value + ", " + seats + (seats === 1 ? " seat" : " seats") +
    " to " + selected.to + " on " + selected.sacco + " at " + $("b-time").value +
    ". Total: " + formatKes(seats * selected.fare) + ".";
  confirmation.append(heading, details);

  form.hidden = true;
  confirmation.hidden = false;
  form.reset();
});

$("b-cancel").addEventListener("click", () => {
  booking.hidden = true;
  form.reset();
});

// ----- Events -----
[searchBox, timeFilter, fareFilter, typeFilter].forEach((el) => {
  el.addEventListener("input", render);
});

$("clear").addEventListener("click", () => {
  searchBox.value = "";
  timeFilter.value = "";
  fareFilter.value = "";
  typeFilter.value = "";
  render();
});

render();