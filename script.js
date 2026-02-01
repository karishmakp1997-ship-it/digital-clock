function updateClock() {
  const now = new Date();

  let hours = now.getHours();
  let minutes = now.getMinutes();
  let seconds = now.getSeconds();

  // AM / PM
  let ampm = hours >= 12 ? "PM" : "AM";

  // Convert 24hr to 12hr
  hours = hours % 12;
  hours = hours ? hours : 12;

  // Add leading zeros
  hours = hours < 10 ? "0" + hours : hours;
  minutes = minutes < 10 ? "0" + minutes : minutes;
  seconds = seconds < 10 ? "0" + seconds : seconds;

  const timeString = `${hours}:${minutes}:${seconds}`;

  // Set time
  document.getElementById("time").innerText = timeString;

  // Set AM/PM badge
  const badge = document.getElementById("ampm");
  badge.innerText = ampm;

  // Change glow color based on AM/PM
  if (ampm === "AM") {
    badge.style.boxShadow = "0 0 15px #00fff7";
  } else {
    badge.style.boxShadow = "0 0 15px #ff00e6";
  }

  // Date display
  const options = {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  };
  document.getElementById("date").innerText =
    now.toLocaleDateString(undefined, options);
}

// Run every second
setInterval(updateClock, 1000);

// Initial call
updateClock();
