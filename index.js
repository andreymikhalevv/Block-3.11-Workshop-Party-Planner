// === Constants ===
const BASE = "https://fsa-crud-2aa9294fe819.herokuapp.com/api";
const COHORT = "/2601-FTB-ET-WEB-FT"; // Make sure to change this!
const API = BASE + COHORT;

// === State ===
let parties = [];
let selectedParty;
let rsvps = [];
let guests = [];

/** Updates state with all parties from the API */

async function fetchParties() {
  try {
    const response = await fetch(`${API}/events`);
    const data = await response.json();
    parties = data.data;
    render();
  } catch (error) {
    console.error("Error fetching parties:", error);
  }
}
console.log(parties);

/** Updates state with a single party from the API */
async function fetchParty(partyId) {
  try {
    const response = await fetch(`${API}/events/${partyId}`);
    const data = await response.json();
    selectedParty = data.data;
    render();
  } catch (error) {
    console.error("Error fetching party:", error);
  }
}

/** Updates state with all RSVPs from the API */

async function fetchRsvps() {
  try {
    const response = await fetch(`${API}/rsvps`);
    const data = await response.json();
    rsvps = data.data;
    render();
  } catch (error) {
    console.error("Error fetching RSVPs:", error);
  }
}
/** Updates state with all guests from the API */

async function fetchGuests() {
  try {
    const response = await fetch(`${API}/guests`);
    const data = await response.json();
    guests = data.data;
    render();
  } catch (error) {
    console.error("Error fetching guests:", error);
  }
}

// === Components ===

/** Party name that shows more details about the party when clicked */

function PartylistItem(party) {
  const li = document.createElement("li");
  li.textContent = party.name;
  li.addEventListener("click", () => fetchParty(party.id));
  return li;
}

/** A list of names of all parties */

function PartyList(parties) {
  const ul = document.createElement("ul");
  parties.forEach((party) => {
    const partyItem = PartylistItem(party);
    ul.appendChild(partyItem);
  });
  return ul;
}

/** Detailed information about the selected party */

/*function PartyDetails(party) {
  const div = document.createElement("div");
  div.innerHTML = `
    <h2>${party.name}</h2>
    <p><strong>ID:</strong> ${party.id}</p>
    <p><strong>Date:</strong> ${new Date(party.date).toLocaleDateString()}</p>
    <p><strong>Location:</strong> ${party.location}</p>
    <p><strong>Description:</strong> ${party.description}</p>
  `;
  return div;
}*/

function PartyDetails(party) {
  if (!party) {
    const p = document.createElement("p");
    p.textContent = "Select a party to see details.";
    return p;
  }

  const div = document.createElement("div");

  const date = party.date
    ? new Date(party.date).toLocaleDateString()
    : "Unknown date";

  div.innerHTML = `
    <h2>${party.name ?? "Unnamed Party"}</h2>
    <p><strong>ID:</strong> ${party.id ?? "N/A"}</p>
    <p><strong>Date:</strong> ${date}</p>
    <p><strong>Location:</strong> ${party.location ?? "N/A"}</p>
    <p><strong>Description:</strong> ${party.description ?? "N/A"}</p>
  `;

  return div;
}

/** List of guests attending the selected party */

function GuestList(guests, rsvps, partyId) {
  const div = document.createElement("div");
  div.innerHTML = `<h3>Guests RSVP'd:</h3>`;

  const rsvpsForParty = rsvps.filter((rsvp) => rsvp.partyId === partyId);

  const attendingGuests = rsvpsForParty
    .map((rsvp) => guests.find((g) => g._id === rsvp.guestId))
    .filter(Boolean);

  if (attendingGuests.length === 0) {
    const p = document.createElement("p");
    p.textContent = "No RSVPs yet.";
    div.appendChild(p);
    return div;
  }

  const ul = document.createElement("ul");
  attendingGuests.forEach((guest) => {
    const li = document.createElement("li");
    li.textContent = guest.name;
    ul.appendChild(li);
  });

  div.appendChild(ul);
  return div;
}

// Simple components can also be created anonymously:

const GuestListItem = (guest) => {
  const li = document.createElement("li");
  li.textContent = guest.name;
  return li;
};

// === Render ===

function render() {
  const app = document.getElementById("app");
  app.innerHTML = ``;

  const title = document.createElement("h1");
  title.textContent = "Party Planner";

  const main = document.createElement("main");

  //left side - party list

  const listSection = document.createElement("section");
  listSection.innerHTML = `<h2>Upcoming Parties</h2>`;
  listSection.append(PartyList(parties));

  //right side - party details

  const detailsSection = document.createElement("section");
  detailsSection.id = `selected`;
  detailsSection.innerHTML = `<h2>Party Details</h2>`;

  if (selectedParty) {
    detailsSection.append(
      PartyDetails(selectedParty),
      GuestList(guests, rsvps, selectedParty._id),
    );
  } else {
    const p = document.createElement("p");
    p.textContent = "Select a party to see details.";
    detailsSection.append(p);
  }
  main.append(listSection, detailsSection);
  app.append(title, main);
}

async function init() {
  await fetchGuests();
  await fetchRsvps();
  await fetchParties();
  console.log("parties:", parties);
}

init();
