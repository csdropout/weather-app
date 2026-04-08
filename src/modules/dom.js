export { renderForecastGroup, renderCurrentConditions, renderGIPHY, renderLocationHeading};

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
  cardGroup.textContent = "";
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

function renderLocationHeading(location) {
  const heading = document.querySelector(".current-country");
  heading.textContent = location;
}

function renderGIPHY(giphyURL) {
  const giphy = document.querySelector("#giphy");
  giphy.src = giphyURL;
}

function renderCurrentConditions(data) {
  const details = document.querySelector(".current-condition-details");
  details.textContent = "";

  const time = document.createElement("p");
  const temp = document.createElement("p");
  const feelslike = document.createElement("p");
  const humidity = document.createElement("p");
  const precipitation = document.createElement("p");
  const uvIndex = document.createElement("p");
  const condition = document.createElement("p");

  time.classList.add("current-time", "detail");
  temp.classList.add("current-temp", "detail");
  feelslike.classList.add("current-feelslike", "detail");
  humidity.classList.add("current-humidity", "detail");
  precipitation.classList.add("current-precipitation", "detail");
  uvIndex.classList.add("current-uv", "detail");
  condition.classList.add("current-condition", "detail");

  time.textContent = `Time: ${data.datetime}`;
  temp.textContent = `Temp: ${data.temp}`;
  feelslike.textContent = `Feels like: ${data.feelslike}`;
  humidity.textContent = `Humidity: ${data.humidity}`;
  precipitation.textContent = `Prec prob: ${data.precipprob}`;
  uvIndex.textContent = `UV Index: ${data.uvindex}`;
  condition.textContent = `Condition: ${data.conditions}`;

  details.append(
    time,
    temp,
    feelslike,
    humidity,
    precipitation,
    uvIndex,
    condition,
  );
}
