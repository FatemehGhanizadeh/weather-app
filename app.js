import getWeather from "./utils/httpReq.js";
import { showModal,removeModal } from "./utils/modal.js";


const cityInput = document.querySelector("input");
const searchBtn = document.querySelector("button");
const weatherContainer = document.getElementById("weather");
const forecastContainer = document.getElementById("forecast");
const locationIcon = document.getElementById("location");
const modalButton=document.getElementById("modal-button");
const loader=document.getElementById("loader")
const Days = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];



const renderCurrentData = (data) => {
 
  if(!data)return;

  console.log(data);
  const weatherJSX = `
 <h1>${data.name},${data.sys.country}</h1>
 <div id="main">
 <img alt="weather icon" src="http://api.openweathermap.org/img/w/${data.weather[0].icon}.png"/>
 <span>${data.weather[0].main}</span>
 <p>${Math.round(data.main.temp)} °C</p>
 </div>
 <div id="info">
 <p>Humidity: <span>${data.main.humidity} %</span></p>
 <p>Wind Speed: <span>${data.wind.speed} m/s </span></p>
 </div>
 `;
  weatherContainer.innerHTML = weatherJSX;
 
};

const getWeekDay = (date) => {
  return Days[new Date(date * 1000).getDay()];
};

const renderForcastWeather = (data) => {
  if(!data)return;
  forecastContainer.innerHTML ="";
  data = data.list.filter((obj) => obj.dt_txt.endsWith("12:00:00"));
  data.forEach((i) => {
    const forecastJsx = `
  <div>
  <img alt="forecast icon" src="http://api.openweathermap.org/img/w/${i.weather[0].icon}.png"/>
  <h3>${getWeekDay(i.dt)}</h3>
  <p>${Math.round(i.main.temp)} °C </p>
  <span>${i.weather[0].main}</span>
  </div>
  `;
    forecastContainer.innerHTML += forecastJsx;
  });
};

const searchHandler = async () => {

  const cityName = cityInput.value.trim().toLowerCase();
  if (!cityName) {
    showModal("please Enter city name");
    return;
  }

  weatherContainer.innerHTML=`<span id="loader"></span>`

  const currentData = await getWeather("weather",cityName);
  renderCurrentData(currentData);
  const forecastData = await getWeather("forecast",cityName);
  renderForcastWeather(forecastData);
};

const positionCallback = async (position) => {
  weatherContainer.innerHTML=`<span id="loader"></span>`
  const currentData = await getWeather("weather",position.coords);
  renderCurrentData(currentData);
  const forecastData = await getWeather("forecast",position.coords);
  renderForcastWeather(forecastData);
};

const errorCallback = (error) => {
  showModal(error.message);
};

const locationHandler = () => {

  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(positionCallback, errorCallback);
  } else {
    showModal("your browser does not support geolocation");
    return;
  }
};

const initHandler=async()=>
{
  const currentData = await getWeather("weather","tabriz");
  renderCurrentData(currentData);
  const forecastData = await getWeather("forecast","tabriz");
  renderForcastWeather(forecastData);
}

searchBtn.addEventListener("click", searchHandler);
locationIcon.addEventListener("click", locationHandler);
modalButton.addEventListener("click",removeModal);
document.addEventListener("DOMContentLoaded",initHandler)
