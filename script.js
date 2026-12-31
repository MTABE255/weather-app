const form = document.querySelector("#weather-form");
async function fetchWeather(city) {
    
  const response = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1`);
  const data = await response.json();
  const lat = data.results[0].latitude;
  const lon = data.results[0].longitude;
  const weatherResponse = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,wind_speed_10m,weather_code`);
  const weatherData = await weatherResponse.json();
  const weatherSection = document.querySelector("#weather-section");
  const weatherInfo = document.createElement("div");
  const cityCountryName = document.createElement("h2");
  const temperature = document.createElement("p");
  const windSpeed = document.createElement("p");
  cityCountryName.textContent = `${data.results[0].name} ${data.results[0].country}`;
  temperature.textContent = `Temperature: ${weatherData.current.temperature_2m}°C`;
  windSpeed.textContent = `Wind Speed: ${weatherData.current.wind_speed_10m}km/h`;
  weatherSection.innerHTML = '';
  weatherInfo.appendChild(cityCountryName);
  weatherInfo.appendChild(temperature);
  weatherInfo.appendChild(windSpeed);
  weatherSection.appendChild(weatherInfo);
  
}
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const city = document.querySelector("#city-input").value.trim();
  fetchWeather(city);
  
  form.reset();
});
  