const button = document.querySelector("button");
const search = document.querySelector("#search");

button.addEventListener("click", function () {
  const weather = document.querySelector("#weather");
  const input = search.value;

  async function getWeather() {
    try {
      const response = await fetch(
        `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${input}?unitGroup=metric&key=Q49HS879AEG978YZ3B8EL2LME`,
      );
      const weatherData = await response.json();
      weather.textContent = `${weatherData.currentConditions.temp}°C`;
    } catch (error) {
      console.error(error);
    }
  }
  getWeather();
});
