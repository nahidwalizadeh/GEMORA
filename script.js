
/* GEMSTONE SEARCH */

// Get search elements
const searchInput = document.getElementById("gemSearch");
const searchToggle = document.getElementById("searchToggle");
const searchBox = document.querySelector(".header-search");

const gemCards = document.querySelectorAll(
    "#collection .gem-grid .gem-card"
);

const noResults = document.getElementById("noResults");

// Search while typing
searchInput.addEventListener("input", function() {

    const searchValue = searchInput.value.toLowerCase().trim();

    let found = false;

    gemCards.forEach(function(card) {

        const gemName = card.querySelector("h3").textContent.toLowerCase();

        if (gemName.includes(searchValue)) {
            card.style.display = "block";
            found = true;
        } else {
            card.style.display = "none";
        }

    });

    noResults.style.display = found ? "none" : "block";

});

// Search icon
searchToggle.addEventListener("click", function() {

    const searchValue = searchInput.value.toLowerCase().trim();

    // Open search box
    if (!searchBox.classList.contains("active")) {

        searchBox.classList.add("active");
        searchInput.focus();

    }

    // Close search box if empty
    else if (searchValue === "") {

        searchBox.classList.remove("active");

    }

    // Find gemstone
    else {

        const matchedCard = Array.from(gemCards).find(function(card) {

            const gemName = card.querySelector("h3").textContent.toLowerCase();

            return gemName.includes(searchValue);

        });

        if (matchedCard) {

            matchedCard.style.display = "block";

            // Show all cards
            gemCards.forEach(function(card) {
                card.style.display = "block";
            });

            noResults.style.display = "none";

            // Open selected gemstone
            matchedCard.click();

        }

    }

});

// Search with Enter key
searchInput.addEventListener("keydown", function(event) {

    if (event.key === "Enter") {
        searchToggle.click();
    }

});


// CONTACT FORM VALIDATION

const contactForm = document.getElementById("contactForm");

const contactName = document.getElementById("contactName");
const contactEmail = document.getElementById("contactEmail");
const contactMessage = document.getElementById("contactMessage");
const formMessage = document.getElementById("formMessage");

contactForm.addEventListener("submit", function(event) {

    // Prevent page reload
    event.preventDefault();

    const nameValue = contactName.value.trim();
    const emailValue = contactEmail.value.trim();
    const messageValue = contactMessage.value.trim();

    // Check empty fields
    if (nameValue === "" || emailValue === "" || messageValue === "") {

        formMessage.textContent = "Please fill in all fields.";
        formMessage.style.color = "#ff6b6b";

    }

    // Check email
    else if (!emailValue.includes("@") || !emailValue.includes(".")) {

        formMessage.textContent = "Please enter a valid email address.";
        formMessage.style.color = "#ff6b6b";

    }

    // Success message
    else {

        formMessage.textContent = "Thank you! Your message is ready.";
        formMessage.style.color = "#C6A15B";

        contactForm.reset();

    }

});

/* MOBILE HAMBURGER MENU */

const menuToggle = document.getElementById("menuToggle");
const navbar = document.getElementById("navbar");

// Open and close menu
menuToggle.addEventListener("click", function() {

    navbar.classList.toggle("active");

});

// Close menu after clicking a link
const navLinks = navbar.querySelectorAll("a");

navLinks.forEach(function(link) {

    link.addEventListener("click", function() {

        navbar.classList.remove("active");

    });

});


// GEMORA - GEMSTONE PRICE CALCULATOR

const calculateBtn = document.getElementById("calculateBtn");

calculateBtn.addEventListener("click", function() {

    const gemType = document.getElementById("gemType").value;

    const gemWeight = Number(document.getElementById("gemWeight").value);

    const priceResult = document.getElementById("priceResult");

    const prices = {
        emerald: 800,
        ruby: 1000,
        sapphire: 700,
        diamond: 2500
    };

    if (gemWeight <= 0 || isNaN(gemWeight)) {

        priceResult.textContent = "Please enter a valid weight.";

    } else {

        const totalPrice = prices[gemType] * gemWeight;

        priceResult.textContent =
            "Estimated Price: $" + totalPrice.toLocaleString("en-US");

    }

});
