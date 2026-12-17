import "./styles.css";

const form = document.querySelector("#searchForm");
const search = document.querySelector("#search");
const content = document.querySelector("#content");

form.addEventListener("submit", function (e) {
  e.preventDefault();
  const weather = document.querySelector("#weather");
  const location = document.querySelector("#location");
  const conditions = document.querySelector("#conditions");
  const time = document.querySelector("#time");
  const input = search.value;

  async function getWeather() {
    try {
      const response = await fetch(
        `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${input}?unitGroup=metric&key=Q49HS879AEG978YZ3B8EL2LME`,
      );
      const weatherData = await response.json();
      console.log(weatherData);
      const currentTime = new Date(
        weatherData.currentConditions.datetimeEpoch * 1000,
      );
      const celcius = weatherData.currentConditions.temp;
      const fahrenheit = Math.round((celcius * 9) / 5 + 32);
      let isFahrenheit = true;

      weather.textContent = `Temp: ${fahrenheit}°F`;
      weather.dataset.tooltip = "Change to °C";
      weather.onclick = function () {
        isFahrenheit = !isFahrenheit;

        if (isFahrenheit) {
          weather.textContent = `Temp: ${fahrenheit}°F`;
          weather.dataset.tooltip = "Change to °C";
        } else {
          weather.textContent = `Temp: ${celcius}°C`;
          weather.dataset.tooltip = "Change to °F";
        }
      };

      time.textContent = currentTime.toLocaleTimeString("en-US", {
        hour: "numeric",
        minute: "2-digit",
        hour12: true,
        timeZone: weatherData.timezone,
      });

      const icon = weatherData.currentConditions.icon;
      const weatherIcon = document.querySelector("#weatherIcon");
      weatherIcon.src = `https://raw.githubusercontent.com/visualcrossing/WeatherIcons/main/PNG/1st%20Set%20-%20Monochrome/${icon}.png`;

      conditions.textContent = `Conditions: ${weatherData.description}`;
      location.textContent = `${weatherData.resolvedAddress}`;
      form.classList.add("searched");
      content.style.display = "flex";
    } catch (error) {
      console.error(error);
    }
  }
  getWeather();
});
