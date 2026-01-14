# Hotel Reservation System

This project is a hotel room reservation system built using HTML, CSS, and JavaScript.  
It dynamically allocates rooms to guests while minimizing total travel time based on room positions and floor distance.

---

## Features

- Book up to 5 rooms at a time
- Priority booking on the same floor
- Travel time minimization when booking across floors
- Floor-wise visual layout of rooms
- Random pre-occupancy simulation
- Reset booking functionality
- User-friendly error handling and messages

---

## Hotel Structure

- Floors 1 to 9 have 10 rooms each
- Floor 10 has 7 rooms
- Rooms are arranged left to right
- Lift and stairs are located on the left side

---

## Travel Time Rules

- Horizontal movement between adjacent rooms: 1 minute
- Vertical movement between floors: 2 minutes per floor
- Total travel time is calculated between the first and last booked room

---

## Tech Stack

- HTML
- CSS
- JavaScript (Vanilla)

---

## How to Run Locally

1. Download or clone the repository
2. Open the project folder in VS Code
3. Open `index.html` in a browser or using Live Server

---

## Author

Built by Megha Bachiyani
Built as an Unstop assignment to demonstrate problem-solving, UI design, and JavaScript logic.
