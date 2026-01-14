const roomsGrid = document.getElementById("roomsGrid");
const infoPanel = document.getElementById("infoPanel");
const popup = document.getElementById("popup");
const popupMessage = document.getElementById("popupMessage");

const TOTAL_FLOORS = 10;
let rooms = [];

/* Popup helpers */
function showPopup(message) {
  popupMessage.textContent = message;
  popup.style.display = "flex";
}

function closePopup() {
  popup.style.display = "none";
}

/* Create rooms */
for (let floor = 1; floor <= TOTAL_FLOORS; floor++) {
  const count = floor === 10 ? 7 : 10;
  for (let pos = 1; pos <= count; pos++) {
    rooms.push({ id: floor * 100 + pos, floor, pos, booked: false });
  }
}

/* Render */
function render(selected = []) {
  roomsGrid.innerHTML = "";

  for (let floor = 10; floor >= 1; floor--) {
    const row = document.createElement("div");
    row.className = "floor-row";

    const floorRooms = rooms.filter(r => r.floor === floor);

    floorRooms.forEach(r => {
      const div = document.createElement("div");
      div.className = "room";
      div.textContent = r.id;
      if (r.booked) div.classList.add("booked");
      if (selected.includes(r.id)) div.classList.add("selected");
      row.appendChild(div);
    });

    if (floor === 10) {
      for (let i = 0; i < 3; i++) row.appendChild(document.createElement("div"));
    }

    roomsGrid.appendChild(row);
  }
}

/* Travel time */
function travelTime(a, b) {
  return Math.abs(a.pos - b.pos) + Math.abs(a.floor - b.floor) * 2;
}

/* Booking */
function bookRooms() {
  const n = Number(document.getElementById("roomCount").value);

  if (n > 5) {
    showPopup("Only 5 rooms are allowed per booking.");
    return;
  }

  const available = rooms.filter(r => !r.booked);
  if (available.length < n) {
    showPopup("Sorry, we are booked.\nNo more rooms available.");
    return;
  }

  let bestGroup = null;
  let bestTime = Infinity;

  for (let floor = 1; floor <= TOTAL_FLOORS; floor++) {
    const floorRooms = available.filter(r => r.floor === floor);
    if (floorRooms.length >= n) {
      const group = floorRooms.slice(0, n);
      const time = travelTime(group[0], group[group.length - 1]);
      bestGroup = group;
      bestTime = time;
      break;
    }
  }

  if (!bestGroup) {
    const sorted = [...available].sort((a, b) => a.floor - b.floor || a.pos - b.pos);
    bestGroup = sorted.slice(0, n);
    bestTime = travelTime(bestGroup[0], bestGroup[bestGroup.length - 1]);
  }

  bestGroup.forEach(r => r.booked = true);
  render(bestGroup.map(r => r.id));

  infoPanel.innerHTML = `
    <h3>Booking Successful</h3>
    <p><strong>Rooms:</strong><br>${bestGroup.map(r => r.id).join(", ")}</p>
    <p><strong>Total Travel Time:</strong><br>${bestTime} minutes</p>
  `;
}

/* Random */
document.getElementById("randomBtn").onclick = () => {
  const count = Number(document.getElementById("occupiedCount").value);
  if (count < 0 || count > rooms.length) return;

  rooms.forEach(r => r.booked = false);
  rooms.sort(() => Math.random() - 0.5);
  rooms.slice(0, count).forEach(r => r.booked = true);

  infoPanel.innerHTML = "<h3>Booking Info</h3><p>Random occupancy generated</p>";
  render();
};

/* Reset */
document.getElementById("resetBtn").onclick = () => {
  rooms.forEach(r => r.booked = false);
  infoPanel.innerHTML = "<h3>Booking Info</h3><p>No booking yet</p>";
  render();
};

document.getElementById("bookBtn").onclick = bookRooms;

render();
