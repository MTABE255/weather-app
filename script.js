console.log("connected");
const form = document.querySelector("#weather-form");
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const city = document.querySelector("#city-input").value.trim();
  async function fetchWeather(city) {
    const response = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1`);
    const data = await response.json();
    console.log(data.results[0].latitude, data.results[0].longitude);
    
  }
  fetchWeather(city);
  form.reset();
});
  