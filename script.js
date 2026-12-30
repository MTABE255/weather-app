console.log("connected");
const form = document.querySelector("#weather-form");
async function fetchWeather(city) {
  const response = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1`);
  const data = await response.json();
  console.log(data.results[0].latitude, data.results[0].longitude);
  const lat = data.results[0].latitude;
  const lon = data.results[0].longitude;
  const weatherResponse = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,wind_speed_10m,weather_code`);
  const weatherData = await weatherResponse.json();
  console.log(weatherData);
  console.log(weatherData.current.temperature_2m, weatherData.current.wind_speed_10m);
}
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const city = document.querySelector("#city-input").value.trim();
  fetchWeather(city);
  form.reset();
});
  