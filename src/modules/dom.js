export { renderForecastGroup };

function renderForecastGroup(data) {
  const dayNames = [
    "Sunday",
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
  ];
  const cardGroup = document.querySelector("#forecast-card-group");
  for (const d of data) {
    const card = document.createElement("div");
    const dayText = document.createElement("p");
    const tempText = document.createElement("p");
    const maxTempText = document.createElement("span");
    const minTempText = document.createElement("span");
    const precipitationChanceText = document.createElement("p");
    const conditionText = document.createElement("p");

    card.classList.add("card");
    dayText.classList.add("day-text");
    tempText.classList.add("temp-test");
    maxTempText.classList.add("max-temp-text");
    minTempText.classList.add("min-temp-text");
    precipitationChanceText.classList.add("precipitation-chance-text");
    conditionText.classList.add("condition-text");

    let date = new Date(d.datetime);
    let day = date.getDay();
    dayText.textContent = dayNames[day];

    maxTempText.textContent = d.tempmax;
    let separator = document.createTextNode(" | ");
    minTempText.textContent = d.tempmin;
    tempText.append(maxTempText, separator, minTempText);

    precipitationChanceText.textContent = `Precipitation: ${d.precipprob}`;
    conditionText.textContent = d.conditions;

    card.append(dayText, tempText, precipitationChanceText, conditionText);
    cardGroup.appendChild(card);
  }
}
