import "./style.css";
import { fetchWeatherData, fetchGIPHY, extractCurrentConditions, extractDayConditions } from "./modules/API.js";
import { renderForecastGroup, renderCurrentConditions, renderGIPHY, renderLocationHeading } from "./modules/dom.js";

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
    const resolvedAddress = data.resolvedAddress;
    const currentConditions = extractCurrentConditions(data.currentConditions);
    const forecastDays = extractDayConditions(data.days);
    stateManager.setLocation(resolvedAddress);
    renderLocationHeading(resolvedAddress);
    fetchGIPHY(currentConditions.conditions).then((url) => {
      renderGIPHY(url);
    });
    renderCurrentConditions(currentConditions);
    renderForecastGroup(forecastDays);
  });
}

searchForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const inputTrimmed = inputLocation.value.trim();
  if (!inputTrimmed) {
    inputLocation.setCustomValidity("Field cannot be empty");
    return;
  }
  inputLocation.setCustomValidity("");
  stateManager.setLocation(inputTrimmed);
  flow();
});

celsiusButton.addEventListener("click", () => {
  if (stateManager.getUnitGroup() === "metric") return;
  stateManager.setUnitGroup("metric");
  celsiusButton.classList.add("active");
  fahrenheitButton.classList.remove("active");
  flow();
});

fahrenheitButton.addEventListener("click", () => {
  if (stateManager.getUnitGroup() === "us") return;
  stateManager.setUnitGroup("us");
  fahrenheitButton.classList.add("active");
  celsiusButton.classList.remove("active");
  flow();
});

const init = (() => {
  flow();
})();
