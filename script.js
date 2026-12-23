
const packages = {
    Goa: 5999,
    Manali: 9999,
    Dubai: 24999,
    Kashmir: 12999
};

let bookings = JSON.parse(localStorage.getItem("travelBookings")) || [];

const bookingForm = document.getElementById("bookingForm");
const destination = document.getElementById("bookingDestination");
const travellers = document.getElementById("travellers");
const totalPrice = document.getElementById("totalPrice");
const bookingList = document.getElementById("bookingList");

// Set minimum travel date
const today = new Date().toISOString().split("T")[0];

document.getElementById("travelDate").min = today;
document.getElementById("searchDate").min = today;

// Open Booking Form
function openBooking(place, price) {
    destination.value = place;
    updatePrice();

    document.getElementById("booking").scrollIntoView({
        behavior: "smooth"
    });
}

// Calculate Total Price
function updatePrice() {
    const place = destination.value;
    const count = Number(travellers.value) || 0;

    if (place && count > 0) {
        const total = packages[place] * count;
        totalPrice.textContent = `Total Price: ₹${total.toLocaleString("en-IN")}`;
    } else {
        totalPrice.textContent = "Total Price: ₹0";
    }
}

destination.addEventListener("change", updatePrice);
travellers.addEventListener("input", updatePrice);

// Search Trips
document.getElementById("searchForm").addEventListener("submit", function(e) {
    e.preventDefault();

    const searchPlace = document.getElementById("searchDestination").value.trim().toLowerCase();
    const searchDate = document.getElementById("searchDate").value;

    const matchedPlace = Object.keys(packages).find(place =>
        place.toLowerCase().includes(searchPlace)
    );

    if (matchedPlace) {
        destination.value = matchedPlace;
        document.getElementById("travelDate").value = searchDate;

        updatePrice();

        document.getElementById("packages").scrollIntoView({
            behavior: "smooth"
        });

        alert(`${matchedPlace} package found! Please select Book Now or complete your booking.`);
    } else {
        alert("Sorry! No matching destination found. Try Goa, Manali, Dubai or Kashmir.");
    }
});

// Save Booking
bookingForm.addEventListener("submit", function(e) {
    e.preventDefault();

    const name = document.getElementById("customerName").value.trim();
    const email = document.getElementById("customerEmail").value.trim();
    const place = destination.value;
    const date = document.getElementById("travelDate").value;
    const count = Number(travellers.value);

    if (!packages[place] || count < 1 || !Number.isInteger(count)) {
        alert("Please enter valid booking details.");
        return;
    }

    if (date < today) {
        alert("Please select a future travel date.");
        return;
    }

    const total = packages[place] * count;

    const booking = {
        id: Date.now(),
        name,
        email,
        place,
        date,
        count,
        total
    };

    bookings.push(booking);

    localStorage.setItem("travelBookings", JSON.stringify(bookings));

    alert("Your trip has been booked successfully!");

    bookingForm.reset();
    updatePrice();
    displayBookings();
});

// Display Bookings
function displayBookings() {
    bookingList.innerHTML = "";

    if (bookings.length === 0) {
        bookingList.innerHTML = "<p>No bookings available yet.</p>";
        return;
    }

    bookings.forEach(booking => {
        const bookingCard = document.createElement("div");
        bookingCard.className = "booking-item";

        const title = document.createElement("h3");
        title.textContent = booking.place;

        const details = [
            `Booking ID: ${booking.id}`,
            `Customer: ${booking.name}`,
            `Email: ${booking.email}`,
            `Travel Date: ${booking.date}`,
            `Travellers: ${booking.count}`,
            `Total Price: ₹${booking.total.toLocaleString("en-IN")}`
        ];

        bookingCard.appendChild(title);

        details.forEach(detail => {
            const p = document.createElement("p");
            p.textContent = detail;
            bookingCard.appendChild(p);
        });

        const cancelButton = document.createElement("button");
        cancelButton.textContent = "Cancel Booking";
        cancelButton.className = "cancel-btn";
        cancelButton.addEventListener("click", () => {
            cancelBooking(booking.id);
        });

        bookingCard.appendChild(cancelButton);
        bookingList.appendChild(bookingCard);
    });
}

// Cancel Booking
function cancelBooking(id) {
    const confirmCancel = confirm("Are you sure you want to cancel this booking?");

    if (confirmCancel) {
        bookings = bookings.filter(booking => booking.id !== id);

        localStorage.setItem("travelBookings", JSON.stringify(bookings));

        displayBookings();

        alert("Booking cancelled successfully!");
    }
}

// Display Existing Bookings
displayBookings();
