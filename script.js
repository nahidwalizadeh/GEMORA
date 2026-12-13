// Get search input
const searchInput = document.getElementById("gemSearch");

// Get all gemstone cards
const gemCards = document.querySelectorAll("#collection .gem-grid .gem-card");

// Get no results message
const noResults = document.getElementById("noResults");

// Search event
searchInput.addEventListener("input", function() {

    let searchValue = searchInput.value.toLowerCase();

    let found = false;

    gemCards.forEach(function(card) {

        let gemName = card.querySelector("h3").textContent.toLowerCase();

        if (gemName.includes(searchValue)) {

            card.style.display = "block";
            found = true;

        } else {

            card.style.display = "none";

        }
    });
    if (found) {
        noResults.style.display = "none";
    } else {
        noResults.style.display = "block";
    }

});
// Search icon
const searchToggle = document.getElementById("searchToggle");
const searchBox = document.querySelector(".header-search");

searchToggle.addEventListener("click", function() {

    let searchValue = searchInput.value.toLowerCase().trim();

    if (searchValue !== "") {

        let matchedCard = Array.from(gemCards).find(function(card) {

            let gemName = card.querySelector("h3").textContent.toLowerCase();

            return gemName.includes(searchValue);

        });
        if (matchedCard) {

    // Show all gemstone cards again
    gemCards.forEach(function(card) {
        card.style.display = "block";
    });

    // Hide no results message
    noResults.style.display = "none";

    // Go to the selected gemstone
    matchedCard.click();

}

    } else {

        searchBox.classList.toggle("active");

        if (searchBox.classList.contains("active")) {
            searchInput.focus();
        }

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
// MOBILE MENU

const menuToggle = document.getElementById("menuToggle");
const navbar = document.getElementById("navbar");

menuToggle.addEventListener("click", function() {

    navbar.classList.toggle("active");

});