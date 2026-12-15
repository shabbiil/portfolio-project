
// Welcome message
console.log("Welcome to My DevOps Portfolio!");

// Display current year automatically
const footer = document.querySelector("footer p");

if (footer) {
    footer.textContent =
        `© ${new Date().getFullYear()} My DevOps Portfolio. All Rights Reserved.`;
}

// Welcome notification
window.addEventListener("load", function () {
    console.log("Portfolio website loaded successfully!");
});
