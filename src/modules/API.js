const API_KEY = "JM2Z2M3S5F5VPGVP5NSH9Y4H3";

export { fetchWeatherData, fetchGIPHY };

async function fetchWeatherData(location, unitGroup) {
  let url = new URL(
    `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${location}`,
  );
  url.searchParams.append("key", API_KEY);
  url.searchParams.append("unitGroup", unitGroup);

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

// GIPHY
async function fetchGIPHY(condition) {
  const url = new URL('https://api.giphy.com/v1/gifs/translate?api_key=AICOJVZjXQZLlIpZJORlO5IQoUpSkGiD');
  url.searchParams.append('s', condition.concat(" weather"));
  console.log(url);

  try {
      const response = await fetch(url);
      const giphyData = await response.json();
      console.log(giphyData);
      return giphyData.data.images.original.url;
  } catch (error) {
      console.error(error);
  }
}