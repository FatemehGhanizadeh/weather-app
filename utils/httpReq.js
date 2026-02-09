import { showModal } from "./modal.js";

const BASE_URL = `https://api.openweathermap.org/data/2.5`;
const API_KEY = "56757afb7d0f9f457bb38758f5ed7b88";

const getWeather = async (type, data) => {
  const isCity = typeof data === "string";
  const url = `${BASE_URL}/${type}?${
    isCity ? `q=${data}` : `lat=${data.latitude}&lon=${data.longitude}`
  }&appid=${API_KEY}&units=metric`;
  try {
    const res = await fetch(url);
    const json = await res.json();
    if (+json.cod === 200) return json;
    else showModal(json.message);
  } catch (error) {
    showModal("An error occurd when fetching data");
  }
};

export default getWeather;
