const form = document.querySelector("#weather-form");
const weatherCodes = {
  0: "Clear sky",
  1: "Mainly clear",
  2: "Partly cloudy",
  3: "Overcast",
  45: "Fog",
  48: "Depositing rime fog",
  51: "Light drizzle",
  53: "Moderate drizzle",
  55: "Dense drizzle",
  56: "Light freezing drizzle",
  57: "Dense freezing drizzle",
  61: "Light rain",
  63: "Moderate rain",
  65: "Dense rain",
  66: "Light freezing rain",
  67: "Dense freezing rain",
  71: "Light snow fall",
  73: "Moderate snow fall",
  75: "Dense snow fall",
  77: "Snow grains",
  80: "Slight rain showers",
  81: "Moderate rain showers",
  82: "Violent rain showers",
  85: "Slight snow showers",
  86: "Heavy snow showers",
  95: "Thunderstorm",
  96: "Thunderstorm with slight hail",
  97: "Heavy thunderstorm",
  99: "Thunderstorm with heavy hail"
};
async function fetchWeather(city) {
  const weatherSection = document.querySelector("#weather-card");
  const loadingMessage = document.createElement("p");
  loadingMessage.textContent = "Loading weather data...";
  weatherSection.innerHTML = '';
  weatherSection.appendChild(loadingMessage);
  try {
    const response = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1`);
    const data = await response.json();
    if (!data.results || data.results.length === 0) {
      weatherSection.innerHTML = "City not found.";
      return;
    }
    const lat = data.results[0].latitude;
    const lon = data.results[0].longitude;
    const weatherResponse = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,wind_speed_10m,weather_code`);
    const weatherData = await weatherResponse.json();
    const weatherCode = weatherData.current.weather_code;
    const weatherDescription = weatherCodes[weatherCode] || "Unknown weather";
    const weatherInfo = document.createElement("div");
    weatherInfo.className = "weather-card-content";
    const cityCountryName = document.createElement("h2");
    const weatherDescriptionElement = document.createElement("p");
    weatherDescriptionElement.className = "weather-description";
    const temperature = document.createElement("p");
    temperature.className = "temperature";
    const windSpeed = document.createElement("p");
    cityCountryName.textContent = `${data.results[0].name}, ${data.results[0].country}`;
    weatherDescriptionElement.textContent = `${weatherDescription}`;
    temperature.textContent = `${weatherData.current.temperature_2m}°C`;
    windSpeed.textContent = `Wind Speed: ${weatherData.current.wind_speed_10m}km/h`;
    weatherSection.innerHTML = '';
    weatherInfo.appendChild(cityCountryName);
    weatherInfo.appendChild(weatherDescriptionElement);
    weatherInfo.appendChild(temperature);
    weatherInfo.appendChild(windSpeed);
    weatherSection.appendChild(weatherInfo);
  } catch (error) {
      console.error(error);
      weatherSection.textContent = "Something went wrong while fetching the weather data. Please try again later.";
 }
}
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const city = document.querySelector("#city-input").value.trim();
  fetchWeather(city);
  form.reset();
});
  