import "./style.css";
import { fetchWeatherData, fetchGIPHY, extractCurrentConditions, extractDayConditions } from "./modules/API.js";
import { renderForecastGroup, renderCurrentConditions, renderGIPHY } from "./modules/dom.js";

const searchForm = document.querySelector("#search-form");
const inputLocation = document.querySelector("input[name='location']");
const celsiusButton = document.querySelector("#celsius");
const fahrenheitButton = document.querySelector("#fahrenheit");

const stateManager = (() => {
  let unitGroup = "metric";
  let location = "Singapore";

  const setUnitGroup = (unit) => {
    unitGroup = unit;
  };
  const getUnitGroup = () => {
    return unitGroup;
  };
  const setLocation = (newLocation) => {
    location = newLocation;
  };
  const getLocation = () => {
    return location;
  };

  return { setUnitGroup, getUnitGroup, setLocation, getLocation };
})();

function flow() {
  fetchWeatherData(
    stateManager.getLocation(),
    stateManager.getUnitGroup()
  ).then(data => {
    const currentConditions = extractCurrentConditions(data.currentConditions);
    const forecastDays = extractDayConditions(data.days);
    fetchGIPHY(currentConditions.conditions).then((url) => {
      renderGIPHY(url);
    });
    renderCurrentConditions(currentConditions);
    renderForecastGroup(forecastDays);
  });
}

searchForm.addEventListener("submit", (e) => {
  if (!inputLocation.value) return;
  stateManager.setLocation(inputLocation.value);
  e.preventDefault();
  flow();
});

celsiusButton.addEventListener("click", () => {
  if (stateManager.getUnitGroup() === "metric") return;
  stateManager.setUnitGroup("metric");
  flow();
});

fahrenheitButton.addEventListener("click", () => {
  if (stateManager.getUnitGroup() === "us") return;
  stateManager.setUnitGroup("us");
  flow();
});

const init = (() => {
  flow();
})();
