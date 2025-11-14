let input = document.querySelector("#cityInput");
const btn = document.querySelector("#searchBtn");
const result = document.querySelector(".temp");
const city = document.querySelector(".city");
const date = document.querySelector(".date");
const description = document.querySelector(".description");

let url = "https://api.openweathermap.org/data/2.5/weather?units=metric&appid=ebb144fb67860f03807898221c732f1b"

btn.addEventListener("click", weatherRes)

let currentDate = new Date().toDateString();
console.log(currentDate);

async function weatherRes() {
    let value = input.value;
    let response = await fetch(url + `&q=${value}`);
    let data = await response.json();
    date.innerHTML = currentDate;
    description.innerHTML = data.weather[0].description;
    city.innerHTML = data.name;
    result.innerHTML = `${data.main.temp} °C`;
    console.log(data);
    console.log(data.name);
    input.value = ""
}


