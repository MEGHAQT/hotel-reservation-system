const floorsDiv = document.getElementById("floors");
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
  floorsDiv.innerHTML = "";

  for (let floor = 10; floor >= 1; floor--) {

    // Floor label
    const label = document.createElement("div");
    label.className = "floor-label";
    label.textContent = "Floor " + floor;
    floorsDiv.appendChild(label);

    // Rooms row
    const row = document.createElement("div");
    row.className = "floor-row";

    const floorRooms = rooms
      .filter(r => r.floor === floor)
      .sort((a, b) => a.pos - b.pos);

    floorRooms.forEach(room => {
      const box = document.createElement("div");
      box.className = "room";
      box.textContent = room.id;

      if (room.booked) box.classList.add("booked");
      if (selected.includes(room.id)) box.classList.add("selected");

      row.appendChild(box);
    });

    // Padding for floor 10
    if (floor === 10) {
      for (let i = 0; i < 3; i++) {
        const empty = document.createElement("div");
        empty.className = "empty";
        row.appendChild(empty);
      }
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

  if (count < 0 || count > rooms.length) {
    showPopup("Please enter a valid number of rooms to pre-occupy.");
    return;
  }

  // Reset all rooms
  rooms.forEach(room => room.booked = false);

  // Shuffle a COPY, not the original array
  const randomRooms = [...rooms]
    .sort(() => Math.random() - 0.5)
    .slice(0, count);

  randomRooms.forEach(room => room.booked = true);

  infoPanel.innerHTML = `
    <h3>Booking Info</h3>
    <p>${count} rooms randomly pre-occupied</p>
  `;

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
