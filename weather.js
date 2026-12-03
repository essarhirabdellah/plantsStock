import {fetchWeather} from './datamagment.js'
import {cities} from './morocancitiesinfo.js'
//button for ask about loction
let btnWeather = document.querySelector('#weather-btn')
//section of weather
let weatherElmSection = document.querySelector('#weather-section')
function onError(){
    weatherElmSection.textContent = "we can not git your weather loction"
}
async function onSuccess(position) {
     const lat = position.coords.latitude;
     const lon = position.coords.longitude;
     await fetchWeather(lat, lon);
}
//getting loction and ask for allow to get it 
btnWeather.addEventListener('click',()=>{
    inputCity.value = "your loction"
    navigator.geolocation.getCurrentPosition(
        onSuccess,  // Called if user allows
        onError,    // Called if user denies or error
        {
            enableHighAccuracy: true,
            timeout: 10000,        // 10 seconds max
            maximumAge: 50000    // Cache for 5 minutes
        }
    );
});
function getWeatherType(weather) {
    const code = weather.weathercode;
    //const wind = weather.windspeed;
    
    // 🌧️ RAINY (codes 51-67, 80-82, 95-99)
    if ((code >= 51 && code <= 67) || (code >= 80 && code <= 82) || code >= 95) {
        return '🌧️';
    }
    
    // ☁️ CLOUDY (codes 1-3, 45, 48)
    if ((code >= 1 && code <= 3) || code === 45 || code === 48) {
        return '☁️';
    }
    
    // ☀️ CLEAR (code 0)
    if (code === 0) {
        return '☀️';
    }
    
    // ❄️ SNOWY (codes 71-77, 85-86)
    if ((code >= 71 && code <= 77) || code === 85 || code === 86) {
        return '❄️';
    }
    
    return '🌤️';
}

export function creatCardweather(weather, lat, lon) {
    console.log('ceating card')
    weatherElmSection.textContent = ""
    // 1️⃣ Main card container
    const card = document.createElement('div');
    card.classList.add('card');
    //card.style.width = '18rem';

    // 2️⃣ Card header
    const cardHeader = document.createElement('div');
    cardHeader.classList.add('card-header');
    cardHeader.textContent = `${getWeatherType(weather)} Weather`;

    // 3️⃣ List group (ul)
    const listGroup = document.createElement('ul');
    listGroup.classList.add('list-group', 'list-group-flush');

    // 4️⃣ List items (li)
    const item1 = document.createElement('li');
    item1.classList.add('list-group-item');
    item1.textContent = `📍 Coordinates:${lat.toFixed(2)},${lon.toFixed(2)}`;

    const item2 = document.createElement('li');
    item2.classList.add('list-group-item');
    item2.textContent = `🌡️ Temperature:${weather.temperature}°C`;

    const item3 = document.createElement('li');
    item3.classList.add('list-group-item');
    item3.textContent = `💨 Wind Speed:${weather.windspeed} km/h`;

    // 5️⃣ Assemble the list
    listGroup.append(item1, item2, item3);

    // 6️⃣ Assemble the card
    card.append(cardHeader, listGroup);
    weatherElmSection.append(card)
    
}
//section of cities==============================================================
let manuCities = document.querySelector('#cities')
function creatCitychoose(objCity) {
    // 1. Create the button element
const button = document.createElement('button');

// 2. Add the class
button.classList.add('menu-item');

// 3. Set the type attribute
button.type = 'button';

// 4. Set the data attribute (use dataset for data-* attributes)
button.dataset.bsValue = 'us';

// 5. Set the text inside the button
button.textContent = `${objCity.city}`;

// 6. Add it to the page (replace 'container' with your actual parent element ID)
manuCities.append(button);
}


function printAllCities(morrcanCities) {
    for (let marCity of morrcanCities) {
        creatCitychoose(marCity) 
    }
}
printAllCities(cities)


let longOfChoosenCity
let latOfChoosenCity
function getLonLatCity(cityName) {
   let cityIndex = cities.findIndex(city => city.city = cityName)
   longOfChoosenCity = cities[cityIndex].long
   latOfChoosenCity = cities[cityIndex].lat
}
 let inputCity =  document.querySelector('.city-input')
inputCity.addEventListener('click',async (e)=>{
    console.log('letin')
    getLonLatCity(e.target.value)
    await fetchWeather(latOfChoosenCity, longOfChoosenCity)
})