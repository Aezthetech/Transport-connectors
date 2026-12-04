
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

// Photos for the slideshow. Each file must be in the images folder and match the name exactly
// (capital letters count on GitHub Pages).
const photos = [
  { file: "2nk mat 1.webp",         alt: "2NK matatu" },
  { file: "2nk mat 2.webp",         alt: "2NK matatu on the road" },
  { file: "2nk mat 3.webp",         alt: "2NK matatu at the stage" },
  { file: "Nanyuki Cab mat 1.webp", alt: "Nanyuki Cab matatu" },
  { file: "Nanyuki cab mat 2.webp", alt: "Nanyuki Cab matatu on the road" },
  { file: "north rift mat 1.webp",  alt: "North Rift matatu" },
  { file: "north rifft mat 2.webp", alt: "North Rift matatu on the road" },
  { file: "north rift mat 3.webp",  alt: "North Rift matatu at the stage" },
  { file: "2nk lorry.webp",         alt: "2NK courier lorry" }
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

// ----- Photo slideshow -----
function initSlideshow() {
  const box = $("slideshow");
  const track = $("slides");
  const dotBox = $("dots");
  let index = 0;
  let timer = null;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  photos.forEach((p, i) => {
    const img = document.createElement("img");
    img.src = "images/" + encodeURIComponent(p.file);
    img.alt = p.alt;
    if (i > 0) img.loading = "lazy";
    track.appendChild(img);

    const dot = document.createElement("button");
    dot.type = "button";
    dot.className = "dot";
    dot.setAttribute("aria-label", "Show photo " + (i + 1));
    dot.addEventListener("click", () => { show(i); restart(); });
    dotBox.appendChild(dot);
  });

  function show(i) {
    index = (i + photos.length) % photos.length;
    track.style.transform = "translateX(-" + index * 100 + "%)";
    Array.from(dotBox.children).forEach((d, n) => {
      d.classList.toggle("active", n === index);
      if (n === index) d.setAttribute("aria-current", "true");
      else d.removeAttribute("aria-current");
    });
  }

  function start() {
    if (reduceMotion || timer) return;
    timer = setInterval(() => show(index + 1), 4000);
  }
  function stop() {
    clearInterval(timer);
    timer = null;
  }
  function restart() { stop(); start(); }

  $("slide-prev").addEventListener("click", () => { show(index - 1); restart(); });
  $("slide-next").addEventListener("click", () => { show(index + 1); restart(); });
  box.addEventListener("mouseenter", stop);
  box.addEventListener("mouseleave", start);
  box.addEventListener("focusin", stop);
  box.addEventListener("focusout", start);

  show(0);
  start();
}

initSlideshow();