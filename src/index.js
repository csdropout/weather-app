import './style.css';
import { fetchWeatherData } from "./modules/API.js";
import { renderForecastGroup } from './modules/dom.js';

fetchWeatherData('Singapore').then(([currentConditions, processedDays]) => {
    renderForecastGroup(processedDays);
});