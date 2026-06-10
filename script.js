const events = [
    {
        name: "Tech Conference",
        date: "2026-12-15",
        description: "Latest technology trends and innovations."
    },
    {
        name: "Web Development Workshop",
        date: "2026-08-20",
        description: "Learn HTML, CSS and JavaScript."
    },
    {
        name: "Past Networking Event",
        date: "2025-01-10",
        description: "Professional networking session."
    }
];

// DOM Elements
const eventList = document.getElementById("eventsContainer");
const searchInput = document.getElementById("searchInput");
const eventForm = document.getElementById("eventForm");
const warningMessage = document.getElementById("errorMsg");

// Fix: proper date comparison
function isPastEvent(dateString) {
    const today = new Date();
    const eventDate = new Date(dateString);

    today.setHours(0, 0, 0, 0);
    eventDate.setHours(0, 0, 0, 0);

    return eventDate < today;
}

// Render Events
function displayEvents() {

    eventList.innerHTML = "";

    const searchValue = searchInput.value.toLowerCase();

    const filteredEvents = events.filter(event => {
        return (
            event.name.toLowerCase().includes(searchValue) ||
            event.date.includes(searchValue)
        );
    });

    // Sort by date (required)
    filteredEvents.sort((a, b) => new Date(a.date) - new Date(b.date));

    filteredEvents.forEach((event, index) => {

        const card = document.createElement("div");
        card.classList.add("event-card");

        // Past event styling
        if (isPastEvent(event.date)) {
            card.classList.add("past"); // MATCH CSS requirement
        }

        card.innerHTML = `
            <h3>${event.name}</h3>
            <p><strong>Date:</strong> ${event.date}</p>
            <p>${event.description}</p>
            <button class="delete-btn" onclick="deleteEvent(${index})">
                Delete
            </button>
        `;

        eventList.appendChild(card);
    });
}

// Delete Event
function deleteEvent(index) {
    events.splice(index, 1);
    displayEvents();
}

// Add Event
eventForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const eventName = document.getElementById("eventName").value.trim();
    const eventDate = document.getElementById("eventDate").value;
    const eventDescription = document.getElementById("eventDescription").value.trim();

    // Validation (required)
    if (!eventName || !eventDate || !eventDescription) {
        warningMessage.textContent = "Please fill all fields.";
        return;
    }

    warningMessage.textContent = "";

    events.push({
        name: eventName,
        date: eventDate,
        description: eventDescription
    });

    // Auto sort after adding (required)
    events.sort((a, b) => new Date(a.date) - new Date(b.date));

    eventForm.reset();
    displayEvents();
});

// Search (clean implementation)
searchInput.addEventListener("input", displayEvents);

// Initial render
displayEvents();