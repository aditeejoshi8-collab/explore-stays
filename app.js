const PHOTO_URLS = [
  "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1000&q=85",
  "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1000&q=85",
  "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1000&q=85",
  "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1000&q=85",
  "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1000&q=85",
  "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1000&q=85",
  "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1000&q=85",
  "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1000&q=85",
  "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1000&q=85",
  "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1000&q=85",
  "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1000&q=85",
  "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1000&q=85"
];

const STAY_DETAILS = {
  GOA001: {
    description: "A breezy, open-plan villa with room for everyone to spread out. Spend slow mornings by the pool, then wander down to the coast for sunset.",
    setting: ["beach", "relax", "family", "quiet"]
  },
  GOA002: {
    description: "An easygoing apartment in Candolim with the essentials for a comfortable, independent stay. Handy for beach days and dinners out.",
    setting: ["beach", "food", "family", "transit"]
  },
  GOA003: {
    description: "A spacious beach house made for long, sun-filled days. Bring your favourite people, take a dip, and let the evening plans take care of themselves.",
    setting: ["beach", "relax", "family", "quiet"]
  },
  GOA004: {
    description: "A cosy, well-located apartment with a kitchen and the coast close by. A practical base for exploring Calangute and the surrounding beaches.",
    setting: ["beach", "budget", "food", "transit"]
  },
  GOA005: {
    description: "A tucked-away villa in leafy Assagao, with a garden and pool to come home to. A slower, more private way to enjoy North Goa.",
    setting: ["quiet", "relax", "work", "family"]
  },
  GOA006: {
    description: "A light-filled studio with a balcony and the beach nearby. An unfussy little base for a couple of days by the water.",
    setting: ["beach", "couple", "budget", "quiet"]
  },
  BLR001: {
    description: "A relaxed apartment with a garden and kitchen, set in Whitefield. A straightforward home base for work trips or a longer Bangalore stay.",
    setting: ["quiet", "work", "family", "budget"]
  },
  BLR002: {
    description: "A compact urban studio with a dedicated workspace and kitchen, right in the middle of Indiranagar's cafés and neighbourhood life.",
    setting: ["work", "food", "transit", "couple"]
  },
  COO001: {
    description: "A welcoming cottage surrounded by green, with a lake view to wake up to. Ideal for a quiet reset or a few days exploring Madikeri.",
    setting: ["quiet", "relax", "family", "nature"]
  },
  COO002: {
    description: "A simple, garden-surrounded homestay in Kushalnagar with a kitchen and mountain air. A cosy pick for an easygoing Coorg escape.",
    setting: ["quiet", "nature", "budget", "family"]
  },
  GOA007: {
    description: "A comfortable family villa with a pool, kitchen, and parking. Set in South Goa for a calmer pace and days spent together.",
    setting: ["quiet", "relax", "family", "budget"]
  },
  GOA008: {
    description: "A laid-back bungalow in Morjim with a garden and the beach close by. Come for unhurried mornings and easy afternoons outdoors.",
    setting: ["beach", "quiet", "relax", "nature"]
  }
};

const DESCRIPTION_SIGNALS = {
  beach: ["beach", "coast", "ocean", "sea", "waterfront"],
  quiet: ["quiet", "peaceful", "calm", "tranquil", "private", "slow"],
  work: ["work", "business", "remote", "laptop", "wifi", "workspace", "working"],
  family: ["family", "children", "kids", "together", "group"],
  budget: ["budget", "affordable", "cheap", "value", "inexpensive"],
  relax: ["relax", "relaxing", "unwind", "rest", "escape", "slow"],
  transit: ["transit", "transport", "central", "walkable", "cafe", "cafes", "restaurant", "restaurants"],
  food: ["food", "restaurant", "restaurants", "cafe", "cafes", "dining"],
  nature: ["nature", "green", "garden", "mountain", "lake", "outdoors"],
  couple: ["couple", "romantic", "two", "partner"]
};

const TYPE_ALIASES = {
  apartment: ["Apartment", "Studio"],
  villa: ["Villa"],
  "beach house": ["Beach House"],
  studio: ["Studio"],
  cottage: ["Cottage"],
  homestay: ["Homestay"],
  bungalow: ["Bungalow"]
};

const form = document.querySelector("#search-form");
const resultsContent = document.querySelector("#results-content");
const resultsSection = document.querySelector("#results-section");
const errorMessage = document.querySelector("#form-error");
let properties = [];
let currentMatches = [];
let lastSearch = null;
let currentView = "results";

const escapeHTML = (value) => String(value).replace(/[&<>"']/g, (char) => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
})[char]);

const formatCurrency = (amount) => new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0
}).format(amount);

function setDefaultDates() {
  const today = new Date();
  const checkin = new Date(today);
  checkin.setDate(today.getDate() + 14);
  const checkout = new Date(checkin);
  checkout.setDate(checkin.getDate() + 3);
  const toISODate = (date) => new Date(date.getTime() - date.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
  document.querySelector("#checkin").value = toISODate(checkin);
  document.querySelector("#checkout").value = toISODate(checkout);
  document.querySelector("#checkin").min = toISODate(today);
  document.querySelector("#checkout").min = toISODate(checkout);
}

function localISODate(date = new Date()) {
  return new Date(date.getTime() - date.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
}

function getSearchValues() {
  const data = new FormData(form);
  return {
    destination: String(data.get("destination") || "").trim(),
    checkin: String(data.get("checkin") || ""),
    checkout: String(data.get("checkout") || ""),
    adults: Number(data.get("adults")),
    children: Number(data.get("children") || 0),
    budget: data.get("budget") ? Number(data.get("budget")) : null,
    budgetBasis: String(data.get("budgetBasis")),
    stayType: String(data.get("stayType")),
    description: String(data.get("description") || "").trim(),
    amenities: data.getAll("amenities").map(String)
  };
}

function validateSearch(search) {
  if (!search.destination) return "Select a city to get started.";
  if (!search.checkin || !search.checkout) return "Choose both check-in and check-out dates.";
  if (search.checkin < localISODate()) return "Check-in can’t be in the past.";
  if (search.checkout <= search.checkin) return "Check-out needs to be after check-in.";
  if (!Number.isInteger(search.adults) || search.adults < 1 || search.adults > 16) return "Choose between 1 and 16 adults.";
  if (!Number.isInteger(search.children) || search.children < 0 || search.children > 10) return "Choose between 0 and 10 children.";
  if (search.budget !== null && (!Number.isFinite(search.budget) || search.budget <= 0)) return "Enter a budget greater than zero, or leave it blank.";
  return "";
}

function nightsBetween(checkin, checkout) {
  return Math.round((new Date(`${checkout}T00:00:00`) - new Date(`${checkin}T00:00:00`)) / 86400000);
}

function matchesDestination(property, destination) {
  const query = destination.toLowerCase();
  return property.destination.toLowerCase().includes(query) || property.area.toLowerCase().includes(query);
}

function isEntirePlace(property) {
  return ["Villa", "Apartment", "Beach House", "Studio", "Cottage", "Homestay", "Bungalow"].includes(property.stay_type);
}

function hasAmenity(property, amenity) {
  if (amenity === "Pet friendly") return property.pet_friendly;
  if (amenity === "Accessibility" || amenity === "Air conditioning") return false;
  return property.amenities.some((item) => item.toLowerCase() === amenity.toLowerCase());
}

function budgetMaximum(search, nights) {
  if (search.budget === null) return null;
  return search.budgetBasis === "total" ? search.budget / nights : search.budget;
}

function descriptionMatch(property, description) {
  const words = description.toLowerCase().match(/[a-z]+/g) || [];
  const signals = new Set(words.flatMap((word) => Object.entries(DESCRIPTION_SIGNALS)
    .filter(([, aliases]) => aliases.includes(word))
    .map(([signal]) => signal)));
  if (signals.size === 0) return { score: 0, matched: [] };
  const setting = STAY_DETAILS[property.id]?.setting || [];
  const matched = [...signals].filter((signal) => setting.includes(signal));
  const areaAndAmenities = `${property.area} ${property.amenities.join(" ")}`.toLowerCase();
  const locationBonus = [...signals].some((signal) => {
    const aliases = DESCRIPTION_SIGNALS[signal];
    return aliases.some((word) => areaAndAmenities.includes(word));
  });
  return { score: matched.length * 2 + (locationBonus ? 1 : 0), matched };
}

function getReason(property, search, nights, descriptionResult) {
  const amenityMatches = search.amenities.filter((amenity) => hasAmenity(property, amenity));
  const reasons = [];
  if (amenityMatches.length) {
    const matchedLabels = amenityMatches.slice(0, 2).map((amenity) => amenity === "WiFi" ? "Wi-Fi" : amenity.toLowerCase());
    reasons.push(`Has ${amenityMatches.length} of ${search.amenities.length} selected must-haves (${matchedLabels.join(", ")})`);
  } else if (search.amenities.length) {
    reasons.push("A good base to start from");
  }
  if (descriptionResult.matched.length) {
    const signal = descriptionResult.matched[0];
    const label = { beach: "beach days", quiet: "a quieter stay", work: "work trips", family: "time together", budget: "value", relax: "unwinding", transit: "getting around", food: "local spots", nature: "the outdoors", couple: "a couples’ trip" }[signal];
    reasons.push(`a good fit for ${label}`);
  }
  if (search.budget !== null) reasons.push("within your budget");
  if (reasons.length === 0) reasons.push(`${property.capacity >= search.adults + search.children ? "Room for your group" : "A well-placed pick"} in ${property.area}`);
  const total = property.nightly_price_inr * nights;
  return `${reasons.join(" · ")}. ${formatCurrency(property.nightly_price_inr)} per night${search.checkin ? `, about ${formatCurrency(total)} total` : ""}.`;
}

function filterProperties(search, ignored = {}) {
  const nights = nightsBetween(search.checkin, search.checkout);
  const maxNightly = budgetMaximum(search, nights);
  const guestCount = search.adults + search.children;
  return properties.filter((property) => {
    if (!ignored.destination && !matchesDestination(property, search.destination)) return false;
    if (!ignored.capacity && property.capacity < guestCount) return false;
    if (!ignored.stayType && search.stayType === "entire" && !isEntirePlace(property)) return false;
    if (!ignored.stayType && search.stayType === "private") return false;
    if (!ignored.budget && maxNightly !== null && property.nightly_price_inr > maxNightly) return false;
    return true;
  });
}

function rankProperties(search) {
  const nights = nightsBetween(search.checkin, search.checkout);
  const maxNightly = budgetMaximum(search, nights);
  const filtered = filterProperties(search).map((property) => {
    const amenityCount = search.amenities.filter((amenity) => hasAmenity(property, amenity)).length;
    const description = descriptionMatch(property, search.description);
    const priceFit = maxNightly === null ? 0 : (maxNightly - property.nightly_price_inr) / maxNightly;
    return {
      property,
      description,
      score: amenityCount * 100 + description.score * 10 + priceFit
    };
  }).sort((a, b) => b.score - a.score || a.property.nightly_price_inr - b.property.nightly_price_inr);
  return filtered.slice(0, 5).map((match) => ({
    ...match,
    reason: getReason(match.property, search, nights, match.description)
  }));
}

function propertyTypeLabel(type) {
  return type === "Beach House" ? "Beach house" : type;
}

function renderCard(match) {
  const { property, reason } = match;
  const nights = nightsBetween(lastSearch.checkin, lastSearch.checkout);
  const total = property.nightly_price_inr * nights;
  const amenities = property.amenities.slice(0, 3).map(escapeHTML).join(" · ");
  const img = PHOTO_URLS[Math.max(0, properties.findIndex((item) => item.id === property.id)) % PHOTO_URLS.length];
  return `
    <article class="stay-card">
      <div class="stay-photo-wrap">
        <img class="stay-photo" src="${img}" alt="${escapeHTML(property.name)} in ${escapeHTML(property.area)}" loading="lazy">
        <span class="photo-tag">${escapeHTML(propertyTypeLabel(property.stay_type))}</span>
      </div>
      <div class="stay-card-body">
        <div class="stay-title-line">
          <div><h3>${escapeHTML(property.name)}</h3><p class="area-label">${escapeHTML(property.area)}, ${escapeHTML(property.destination)}</p></div>
          <div class="price">${formatCurrency(property.nightly_price_inr)}<small>per night</small></div>
        </div>
        <div class="card-rule"></div>
        <div class="stay-facts"><span>Up to ${property.capacity} guests</span><span>${amenities || "Comfortable essentials"}</span></div>
        <p class="why-match"><strong>Why it matches</strong><br>${escapeHTML(reason)}</p>
        <div class="card-bottom"><span class="total-price">Est. total <strong>${formatCurrency(total)}</strong> · ${nights} nights</span><button class="text-button" type="button" data-stay-id="${escapeHTML(property.id)}">View stay <span>↗</span></button></div>
      </div>
    </article>`;
}

function destinationLabel(search) {
  const match = properties.find((property) => matchesDestination(property, search.destination));
  return match && match.destination.toLowerCase().includes(search.destination.toLowerCase()) ? match.destination : search.destination;
}

function renderResults() {
  currentView = "results";
  const search = lastSearch;
  const destination = escapeHTML(destinationLabel(search));
  if (currentMatches.length === 0) {
    const suggestions = [];
    const canRelax = (constraint) => filterProperties(search, constraint).length > 0;
    if (search.budget !== null && canRelax({ budget: true })) {
      suggestions.push(search.budgetBasis === "total" ? "Increase your trip budget" : "Raise your nightly budget");
    }
    if (search.stayType !== "any" && canRelax({ stayType: true })) {
      suggestions.push(search.stayType === "private" ? "Try “No preference” — the sample stays are entire places" : "Try “No preference” for more stay types");
    }
    if (search.adults + search.children > 1 && canRelax({ capacity: true })) suggestions.push("Try a smaller group size");
    if (canRelax({ destination: true })) suggestions.push("Try a destination in our sample collection");
    if (suggestions.length === 0) suggestions.push("Try changing your destination or guest count");
    resultsContent.innerHTML = `
      <div class="empty-state">
        <div class="empty-icon" aria-hidden="true">⌖</div>
        <p class="eyebrow">A little detour</p>
        <h2>No stays found just yet.</h2>
        <p>No sample stays meet your destination, guest capacity, budget, and stay-type filters for <strong>${destination}</strong>. Dates are used for the price estimate only; availability is not checked. Selected must-haves help rank matches.</p>
        <div class="suggestion-list">${suggestions.map((item) => `<span class="suggestion">${escapeHTML(item)}</span>`).join("")}</div>
        <button class="primary-button" type="button" data-edit-search>Adjust my search <span aria-hidden="true">↑</span></button>
      </div>`;
  } else {
    const nights = nightsBetween(search.checkin, search.checkout);
    const guestCount = search.adults + search.children;
    resultsContent.innerHTML = `
      <div class="results-header">
        <div><p class="eyebrow">A few good places</p><h2>Stays in <em>${destination}</em></h2><p class="results-meta">${currentMatches.length} thoughtful ${currentMatches.length === 1 ? "match" : "matches"} · ${nights} ${nights === 1 ? "night" : "nights"} · ${guestCount} ${guestCount === 1 ? "guest" : "guests"}${search.description ? " · matched to your trip note" : ""}</p></div>
        <label class="sort-control">Sort by <select id="sort-results"><option value="match">Best match</option><option value="price">Price: low to high</option></select></label>
      </div>
      <div class="stay-grid">${currentMatches.map(renderCard).join("")}</div>
      <p class="listing-note">Fictional sample data · Not live Airbnb inventory · Price estimates only · Availability and reviews aren’t provided</p>`;
  }
  resultsSection.hidden = false;
}

function renderDetail(id) {
  const property = properties.find((item) => item.id === id);
  if (!property) return;
  currentView = "detail";
  const details = STAY_DETAILS[property.id];
  const nights = nightsBetween(lastSearch.checkin, lastSearch.checkout);
  const total = property.nightly_price_inr * nights;
  const index = Math.max(0, properties.findIndex((item) => item.id === property.id));
  const photoSet = [0, 1, 2].map((offset) => PHOTO_URLS[(index + offset) % PHOTO_URLS.length]);
  const amenities = [...property.amenities, ...(property.pet_friendly ? ["Pet friendly"] : [])];
  resultsContent.innerHTML = `
    <button class="back-button" type="button" data-back><span>←</span> Back to your matches</button>
    <article class="detail-view">
      <div class="detail-gallery">${photoSet.map((src, photoIndex) => `<img src="${src}" alt="${escapeHTML(property.name)} — photo ${photoIndex + 1}" ${photoIndex ? 'loading="lazy"' : ""}>`).join("")}</div>
      <div class="detail-content">
        <div class="detail-heading">
          <div><p class="eyebrow">${escapeHTML(property.area)} · ${escapeHTML(property.destination)}</p><h2>${escapeHTML(property.name)}</h2><p class="detail-type">${escapeHTML(propertyTypeLabel(property.stay_type))} · Up to ${property.capacity} guests</p></div>
          <div class="detail-price">${formatCurrency(property.nightly_price_inr)}<small>per night</small></div>
        </div>
        <div class="detail-columns">
          <div><h3>A place to settle in</h3><p>${escapeHTML(details.description)}</p><p>Selected for your ${escapeHTML(lastSearch.destination)} trip${lastSearch.description ? `: “${escapeHTML(lastSearch.description)}”` : ""}. ${escapeHTML(getReason(property, lastSearch, nights, descriptionMatch(property, lastSearch.description)))}</p></div>
          <div><h3>The good-to-knows</h3><div class="detail-amenities">${amenities.map((amenity) => `<span>${escapeHTML(amenity === "WiFi" ? "Wi-Fi" : amenity)}</span>`).join("")}</div></div>
        </div>
        <div class="detail-footer"><p>Estimated ${nights}-night total <strong>${formatCurrency(total)}</strong><br>Fictional sample listing · Illustrative photos · Availability and reviews aren’t provided</p><button class="primary-button" type="button" data-back>Back to results <span aria-hidden="true">↗</span></button></div>
      </div>
    </article>`;
  resultsSection.scrollIntoView({ behavior: "smooth", block: "start" });
}

function submitSearch(event) {
  event.preventDefault();
  const search = getSearchValues();
  const error = validateSearch(search);
  errorMessage.textContent = error;
  errorMessage.hidden = !error;
  if (error) return;
  lastSearch = search;
  currentMatches = rankProperties(search);
  renderResults();
  resultsSection.scrollIntoView({ behavior: "smooth", block: "start" });
}

function bindEvents() {
  form.addEventListener("submit", submitSearch);
  document.querySelector("#checkin").addEventListener("change", (event) => {
    const checkout = document.querySelector("#checkout");
    const minCheckout = new Date(`${event.target.value}T00:00:00`);
    minCheckout.setDate(minCheckout.getDate() + 1);
    const localDate = new Date(minCheckout.getTime() - minCheckout.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
    checkout.min = localDate;
    if (!checkout.value || checkout.value <= event.target.value) checkout.value = localDate;
  });
  resultsContent.addEventListener("click", (event) => {
    const stayButton = event.target.closest("[data-stay-id]");
    if (stayButton) renderDetail(stayButton.dataset.stayId);
    if (event.target.closest("[data-back]")) renderResults();
    if (event.target.closest("[data-edit-search]")) {
      document.querySelector("#search").scrollIntoView({ behavior: "smooth", block: "start" });
      document.querySelector("#destination").focus({ preventScroll: true });
    }
  });
  resultsContent.addEventListener("change", (event) => {
    if (event.target.id !== "sort-results" || currentView !== "results") return;
    if (event.target.value === "price") currentMatches.sort((a, b) => a.property.nightly_price_inr - b.property.nightly_price_inr);
    else currentMatches.sort((a, b) => b.score - a.score || a.property.nightly_price_inr - b.property.nightly_price_inr);
    renderResults();
    document.querySelector("#sort-results").value = event.target.value;
  });
}

async function initialize() {
  setDefaultDates();
  bindEvents();
  try {
    const response = await fetch("./Airbnb%20Test%20JSON%20Data%20set.json");
    if (!response.ok) throw new Error(`Dataset request failed (${response.status}).`);
    const data = await response.json();
    if (!Array.isArray(data.properties) || data.properties.length === 0) throw new Error("The sample listings dataset is empty or invalid.");
    properties = data.properties.map((property, index) => ({ ...property, photo: PHOTO_URLS[index % PHOTO_URLS.length] }));
  } catch (error) {
    console.error("Could not load sample stays:", error);
    resultsSection.hidden = false;
    resultsContent.innerHTML = `<div class="empty-state"><div class="empty-icon" aria-hidden="true">!</div><h2>We couldn’t load the sample stays.</h2><p>Run this page from a local web server so the sample listings file can be loaded. ${escapeHTML(error.message)}</p></div>`;
    return;
  }

  const destinationSelect = document.querySelector("#destination");
  [...new Set(properties.map((property) => property.destination))].sort().forEach((city) => {
    destinationSelect.add(new Option(city, city));
  });
  destinationSelect.value = "Goa";
  document.querySelector("#budget").value = "6500";
  lastSearch = getSearchValues();
  currentMatches = rankProperties(lastSearch);
  renderResults();
}

initialize();
