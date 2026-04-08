const API_KEY = "JM2Z2M3S5F5VPGVP5NSH9Y4H3";

export { fetchWeatherData };

async function fetchWeatherData(location) {
  let url = new URL(
    `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${location}`,
  );
  url.searchParams.append("key", API_KEY);
  url.searchParams.append("unitGroup", "metric");

  try {
    let response = await fetch(url);
    let data = await response.json();
    console.log('Logging data');
    console.log(data);  

    let currentConditions = extractCurrentConditions(data.currentConditions);
    console.log(currentConditions);

    let days = data.days.slice(0, 5);
    let processedDays = [];
    for (const day of days) {
      processedDays.push(extractDayConditions(day));
    }
    console.log(processedDays);
    return [currentConditions, processedDays];
  } catch (e) {
    console.error(e);
  }
}


function extractDayConditions(day) {
  return {
    'datetime': day.datetime,
    'tempmax': day.tempmax,
    'tempmin': day.tempmin,
    'conditions': day.conditions,
    'precipprob': day.precipprob,
    'sunrise': day.sunrise,
    'sunset': day.sunset,
    'icon': day.icon
  }
}

function extractCurrentConditions(current) {
  return {
    'datetime': current.datetime,
    'temp': current.temp,
    'conditions': current.conditions,
    'humidity': current.humidity,
    'feelslike': current.feelslike,
    'precipprob': current.precipprob,
    'uvindex': current.uvindex,
    'icon': current.icon
  }
}