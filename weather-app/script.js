const form = document.querySelector("form");
const city_input = document.querySelector("#city-input");

const info_bx = document.querySelector("#info");
var temp_bx = document.querySelector(".temp_bx");
var f_like_bx = document.querySelector(".f_like_bx");
var desc_bx = document.querySelector(".desc_bx");
var icon_bx = document.querySelector(".icon_bx");
var icon_img = document.querySelector(".icon_img");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  getData(city_input.value);
});

function fetchWeather(city) {
  var url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=3ed1a8944ae36bde087adc8f67d0f04a&units=metric`;
  return new Promise((resolve, reject) => {
    const request = new XMLHttpRequest();

    request.addEventListener("readystatechange", () => {
      if (request.readyState === 4 && request.status === 200) {
        resolve(JSON.parse(request.responseText));
      }
      if (request.readyState === 4 && request.status !== 200) {
        reject(`Failed to fetch weather of ${city}`);
      }
    });

    request.open("GET", url);
    request.send();
  });
}

async function getData(city) {
  try {
    const data = await fetchWeather(city);
    console.log(data);
    temp_bx.innerText = data.main.temp;
    f_like_bx.innerText = data.main.feels_like;
    desc_bx.innerText = data.weather[0].description;
    console.log("city name => ", data.name);
    const icon_url = `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;
    icon_img.setAttribute("src", icon_url);

    info_bx.classList.add("show");

    city_input.value = "";
  } catch (err) {
    console.log(err);
  }
}
