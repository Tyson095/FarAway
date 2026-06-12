function checkRisk() {
  const locationInput = document.getElementById("locationInput");
  const message = document.getElementById("message");
  const location = locationInput.value.trim();

  if (location === "") {
    message.innerText = "Please enter a city or location.";
    return;
  }

  message.innerText = "Checking mock disaster risk...";

  setTimeout(function () {
    showResult(location);
    message.innerText = "Mock risk report generated successfully.";
  }, 1000);
}

function trackLocation() {
  const message = document.getElementById("message");

  if (!navigator.geolocation) {
    message.innerText = "Geolocation is not supported in your browser.";
    return;
  }

  message.innerText = "Requesting location permission...";

  navigator.geolocation.getCurrentPosition(
    function () {
      setTimeout(function () {
        showResult("Your Current Location");
        message.innerText = "Location detected. Showing mock risk result.";
      }, 800);
    },
    function () {
      message.innerText = "Location permission denied. Please enter location manually.";
    }
  );
}

function showResult(city) {
  const results = document.getElementById("results");
  const mapArea = document.getElementById("mapArea");

  const flood = randomNumber(40, 80);
  const earthquake = randomNumber(20, 60);
  const heatwave = randomNumber(50, 90);
  const storm = randomNumber(30, 70);

  let highest = Math.max(flood, earthquake, heatwave, storm);
  let level = "Low";
  let disaster = "Flood";
  let tip = "Stay alert and follow local safety guidelines.";

  if (highest >= 75) {
    level = "High";
  } else if (highest >= 55) {
    level = "Moderate";
  }

  if (highest === heatwave) {
    disaster = "Heatwave";
    tip = "Drink water regularly and avoid going outside during afternoon hours.";
  } else if (highest === flood) {
    disaster = "Flood";
    tip = "Avoid low-lying roads and keep emergency supplies ready.";
  } else if (highest === storm) {
    disaster = "Storm";
    tip = "Stay indoors and secure loose outdoor objects.";
  } else {
    disaster = "Earthquake";
    tip = "Stay away from weak structures and prepare an emergency kit.";
  }

  document.getElementById("resultCity").innerText = "Location: " + city;
  document.getElementById("riskLevel").innerText = level;
  document.getElementById("mainDisaster").innerText = disaster;
  document.getElementById("safetyTip").innerText = tip;

  updateBar("floodBar", "floodText", flood);
  updateBar("earthquakeBar", "earthquakeText", earthquake);
  updateBar("heatwaveBar", "heatwaveText", heatwave);
  updateBar("stormBar", "stormText", storm);

  results.classList.remove("hidden");
  mapArea.classList.add("zoomed");
}

function updateBar(barId, textId, value) {
  document.getElementById(barId).style.width = value + "%";
  document.getElementById(textId).innerText = value + "%";
}

function randomNumber(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function resetResult() {
  document.getElementById("locationInput").value = "";
  document.getElementById("message").innerText = "";
  document.getElementById("results").classList.add("hidden");
  document.getElementById("mapArea").classList.remove("zoomed");

  updateBar("floodBar", "floodText", 0);
  updateBar("earthquakeBar", "earthquakeText", 0);
  updateBar("heatwaveBar", "heatwaveText", 0);
  updateBar("stormBar", "stormText", 0);
}

function submitForm(event) {
  event.preventDefault();
  alert("Thank you! This is a frontend-only demo form.");
}
