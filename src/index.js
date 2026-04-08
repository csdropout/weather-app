import "./style.css";
import { fetchWeatherData, fetchGIPHY } from "./modules/API.js";
import { renderForecastGroup, renderCurrentConditions } from "./modules/dom.js";

const searchForm = document.querySelector("#search-form");
const inputLocation = document.querySelector("input[name='location']");
searchForm.addEventListener("submit", (e) => {
  e.preventDefault();
  fetchWeatherData(inputLocation.value).then(([currentConditions, processedDays]) => {
      fetchGIPHY(currentConditions.conditions).then((url) => {
        renderCurrentConditions(currentConditions, url);
      });
      renderForecastGroup(processedDays);
    },
  );
});

const init = (() => {
  fetchWeatherData("Singapore").then(([currentConditions, processedDays]) => {
    fetchGIPHY(currentConditions.conditions).then((url) => {
      renderCurrentConditions(currentConditions, url);
    });
    renderForecastGroup(processedDays);
  });
})();
