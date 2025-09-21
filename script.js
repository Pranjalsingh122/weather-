const apiKey = "a05407141fa74ed3b7a70755252109";

const searchBtn = document.getElementById("search-btn");
const cityInput = document.getElementById("city-input");
const weatherCard = document.getElementById("weather-card");
const locationEl = document.getElementById("location");
const descriptionEl = document.getElementById("description");
const tempEl = document.getElementById("temp");
const humidityEl = document.getElementById("humidity");
const windEl = document.getElementById("wind");
const errorMsg = document.getElementById("error-msg");
const rainOverlay = document.getElementById("rain-overlay");

searchBtn.addEventListener("click", () => {
  const city = cityInput.value.trim();
  if (!city) {
    showError("Please enter a city name.");
    return;
  }
  fetchWeather(city);
});

cityInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    searchBtn.click();
  }
});

function showError(msg) {
  errorMsg.textContent = msg;
  weatherCard.classList.add("hidden");
  rainOverlay.style.display = "none";
}

async function fetchWeather(city) {
  try {
    errorMsg.textContent = "";
    const url = `https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${encodeURIComponent(city)}&aqi=no`;
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error("City not found.");
    }
    const data = await response.json();

    // Update UI
    weatherCard.classList.remove("hidden");
    locationEl.textContent = `${data.location.name}, ${data.location.country}`;
    descriptionEl.textContent = data.current.condition.text;
    tempEl.textContent = data.current.temp_c.toFixed(1);
    humidityEl.textContent = data.current.humidity;
    windEl.textContent = data.current.wind_kph.toFixed(1);

    // Show rain if condition matches
    if (data.current.condition.text.toLowerCase().includes("rain")) {
      startRain();
    } else {
      stopRain();
    }
  } catch (error) {
    showError(error.message);
  }
}

/* Rain animation */

let rainInterval;

function createRainDrop() {
  const drop = document.createElement("div");
  drop.classList.add("rain-drop");
  drop.style.left = Math.random() * window.innerWidth + "px";
  drop.style.animationDuration = 0.5 + Math.random() * 0.5 + "s";
  drop.style.animationDelay = Math.random() * 1 + "s";
  rainOverlay.appendChild(drop);

  // Remove drop after animation ends
  drop.addEventListener("animationend", () => {
    drop.remove();
  });
}

function startRain() {
  rainOverlay.style.display = "block";
  if (rainInterval) clearInterval(rainInterval);
  rainInterval = setInterval(createRainDrop, 100);
}

function stopRain() {
  rainOverlay.style.display = "none";
  if (rainInterval) {
    clearInterval(rainInterval);
    rainInterval = null;
  }
  // Remove any leftover drops
  rainOverlay.innerHTML = "";
}
