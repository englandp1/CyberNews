
// =================================
// 1. CYBERNEWS WELCOME MESSAGE
// =================================

console.log("Welcome to CyberNews!");


// =================================
// 2. SEARCH CYBERSECURITY NEWS
// =================================

function searchNews() {

    // Get the text entered by the visitor
    let searchInput = document.getElementById("searchInput").value.toLowerCase();

    // Find all news articles
    let newsCards = document.querySelectorAll(".news-card");

    // Check each article
    newsCards.forEach(function(card) {

        let articleText = card.textContent.toLowerCase();

        if (articleText.includes(searchInput)) {
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }

    });

}


// =================================
// 3. CLEAR NEWS SEARCH
// =================================

function clearSearch() {

    // Empty the search box
    document.getElementById("searchInput").value = "";

    // Show all news articles
    let newsCards = document.querySelectorAll(".news-card");

    newsCards.forEach(function(card) {
        card.style.display = "block";
    });

}


// =================================
// 4. FILTER NEWS BY CATEGORY
// =================================

function filterCategory() {

    // Get the selected category
    let categoryFilter = document.getElementById("categoryFilter");

    if (!categoryFilter) return;

    let selectedCategory = categoryFilter.value;

    // Find all news articles
    let newsCards = document.querySelectorAll(".news-card");

    // Check each article
    newsCards.forEach(function(card) {

        let articleCategory = card.getAttribute("data-category");

        if (
            selectedCategory === "all" ||
            articleCategory === selectedCategory
        ) {
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }

    });

}


// =================================
// 5. LIVE DATE AND TIME
// =================================

function updateClock() {

    // Get the current date and time
    let now = new Date();

    // Format the date and time
    let dateTime = now.toLocaleString();

    // Find the clock element
    let clock = document.getElementById("clock");

    // Display the date and time
    if (clock) {
        clock.textContent = dateTime;
    }

}

// Update the clock immediately
updateClock();

// Update the clock every second
setInterval(updateClock, 1000);


// =================================
// 6. DARK MODE AND LIGHT MODE
// =================================

function toggleTheme() {

    // Switch between dark and light mode
    document.body.classList.toggle("light-mode");

}


// =================================
// 7. CYBERNEWS IMAGE SLIDESHOW
// =================================

// Start with the first image
let currentSlide = 0;

// Find all slideshow images
let slides = document.querySelectorAll(".slide");


// Display the selected slide
function showSlide(index) {

    // Do nothing if there are no images
    if (slides.length === 0) return;

    // Hide all slides
    slides.forEach(function(slide) {
        slide.classList.remove("active");
    });

    // Display the selected slide
    slides[index].classList.add("active");

}


// Previous and Next buttons
function changeSlide(direction) {

    // Do nothing if there are no images
    if (slides.length === 0) return;

    // Calculate the next slide
    currentSlide = currentSlide + direction;

    // Go to the last image when moving backwards
    if (currentSlide < 0) {
        currentSlide = slides.length - 1;
    }

    // Return to the first image after the last one
    if (currentSlide >= slides.length) {
        currentSlide = 0;
    }

    // Display the new image
    showSlide(currentSlide);

}


// Automatically change images every 4 seconds
if (slides.length > 0) {

    // Display the first image
    showSlide(currentSlide);

    // Start automatic slideshow
    setInterval(function() {
        changeSlide(1);
    }, 4000);

}
