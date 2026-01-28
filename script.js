// Set the launch date: February 1st, 2026 00:00:00
const launchDate = new Date("Feb 1, 2026 00:00:00").getTime();

function updateCountdown() {
    const now = new Date().getTime();
    const distance = launchDate - now;

    // Time calculations
    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    // Update UI
    document.getElementById("days").innerText = days.toString().padStart(2, '0');
    document.getElementById("hours").innerText = hours.toString().padStart(2, '0');
    document.getElementById("minutes").innerText = minutes.toString().padStart(2, '0');
    document.getElementById("seconds").innerText = seconds.toString().padStart(2, '0');

    // If countdown is finished
    if (distance < 0) {
        clearInterval(timerInterval);
        document.getElementById("countdown").innerHTML = "<h2>WE ARE LIVE!</h2>";
    }
}

// Update every second
const timerInterval = setInterval(updateCountdown, 1000);

// Initial call
updateCountdown();

// Subscription form handling (Mockup)
document.getElementById('subscribeForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const email = document.getElementById('emailInput').value;
    const status = document.getElementById('formStatus');
    
    // Simulate API call
    status.innerText = "Connecting...";
    
    setTimeout(() => {
        status.innerText = "Thank you! We'll notify you at " + email;
        status.style.color = "#00d2ff";
        document.getElementById('emailInput').value = "";
    }, 1000);
});
