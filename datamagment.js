import {creatCardweather} from './weather.js'
//git my data from my file and export it varble
export async function fetchFile() {
    let data = await fetch('plants.json')
    data = await data.json()
    return data
}
//git data of loction
export async function fetchWeather(lat, lon) {
    try {
        const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`;
        
        const response = await fetch(url);
        
        if (!response.ok) {
            throw new Error('Failed to fetch weather data');
        }
        const data = await response.json();
        creatCardweather(data.current_weather, lat, lon);
        
    } catch (error) {
        Swal.fire({
  icon: "error",
  title: error,
  text: "Something went wrong!",
});
    }
}