/**
 * Super Mario Movie Project - Main Logic
 * Handle Cookie Consent Banner Interaction
 */

document.addEventListener('DOMContentLoaded', () => {
    // 1. Select the cookie banner elements from the DOM
    const cookieBanner = document.getElementById('cookie-banner');
    const acceptBtn = document.getElementById('accept-cookies');

    // 2. Check if the user has already accepted cookies in a previous session
    // We use localStorage to persist this information
    const isCookiesAccepted = localStorage.getItem('mario_cookies_accepted');

    if (isCookiesAccepted === 'true') {
        // If already accepted, hide the banner immediately
        if (cookieBanner) cookieBanner.style.display = 'none';
    }

    // 3. Add a click event listener to the "OK" button
    if (acceptBtn && cookieBanner) {
        acceptBtn.addEventListener('click', () => {
            // Add a smooth fade-out effect using CSS transitions
            cookieBanner.style.transition = "opacity 0.5s ease, transform 0.5s ease";
            cookieBanner.style.opacity = "0";
            cookieBanner.style.transform = "translate(-50%, 20px)"; // Moves slightly down while fading

            // Wait for the animation to finish before removing from display
            setTimeout(() => {
                cookieBanner.style.display = 'none';
            }, 500);

            // 4. Save the user's preference in localStorage
            localStorage.setItem('mario_cookies_accepted', 'true');
            
            // Console log for debugging (can be removed later)
            console.log("Cookies preference saved: Accepted");
        });
    } else {
        // Warning if IDs are missing in the HTML
        console.warn("Cookie banner or button ID not found in HTML.");
    }
});