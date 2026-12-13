// Get search input
const searchInput = document.getElementById("gemSearch");

// Get all gemstone cards
const gemCards = document.querySelectorAll(".gem-grid .gem-card");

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