const apiKey = 'fa841c1bf06cc979fbc4c9899c292ad0';

async function getWeather() {
  const city = document.getElementById('cityInput').value;
  if (!city) return alert('Please enter a city name');

  const url = `http://api.weatherstack.com/current?access_key=${apiKey}&query=${city}`;

  try {
    const response = await fetch(url);
    const data = await response.json();

    if (data.error) {
      document.getElementById('weatherResult').innerHTML = `<p style="color:red;">${data.error.info}</p>`;
      return;
    }

    const weatherHtml = `
      <h2>${data.location.name}, ${data.location.country}</h2>
      <img src="${data.current.weather_icons[0]}" alt="Weather Icon" />
      <p><strong>Temperature:</strong> ${data.current.temperature} °C</p>
      <p><strong>Feels Like:</strong> ${data.current.feelslike} °C</p>
      <p><strong>Weather:</strong> ${data.current.weather_descriptions[0]}</p>
      <p><strong>Wind Speed:</strong> ${data.current.wind_speed} km/h</p>
    `;

    document.getElementById('weatherResult').innerHTML = weatherHtml;
  } catch (error) {
    document.getElementById('weatherResult').innerHTML = `<p style="color: red;">Failed to load weather data. Please try again later.</p>`;
  }
}
