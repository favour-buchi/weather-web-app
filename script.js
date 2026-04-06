const API_KEY = `2589562b319cdeb5c2dcd9fb8157d003`
const BASE_URL = `https://api.openweathermap.org/data/2.5/weather`

// ELEMENT SELECTORS
const cityInputEl = document.querySelector('#city-input')
const searchBtn = document.querySelector('#search-btn')

const tempEl = document.querySelector('#temp')
const cityNameEl = document.querySelector('#city-name')
const dateEl = document.querySelector('#date')
const descriptionEl = document.querySelector(`#description`)
const img = document.querySelector(`#weather-icon`)
const humidityEl = document.querySelector('#humidity')
const speedEl = document.querySelector('#wind-speed')
const feelsLikeEl = document.querySelector('#feels-like')
const errMessage = document.querySelector('#error-message')
const weatherInfo = document.querySelector('#weather-info')

async function getWeatherData(city) {
    try{
        const url = `${BASE_URL}?q=${city}&appid=${API_KEY}&units=metric`
        const response = await fetch(url)

        if (!response.ok) {
            errMessage.classList.toggle('error-hide')
            weatherInfo.classList.toggle('error-hide')

            throw new Error(`City not found (${response.status})`)
        }

        const data = await response.json()

        // console.log(data)
        return data
        // displayWeather(data)

    } catch(err) {
        console.error(err.message)
    }
    
}

searchBtn.addEventListener('click', async() => {
    const city = cityInputEl.value
    if (!city) return

    const data = await getWeatherData(city)
    if (data) {
        displayWeather(data)
        weatherInfo.classList.remove('error-hide')
        errMessage.classList.add('error-hide')

    }
})

function displayWeather(data) {
    const {name, main, weather, wind } = data
    
    const { temp, humidity, feels_like } = main
    const { description , icon } = weather[0]
    const { speed } = wind
    
    const date = new Date(); // Creates a date object for right now

    const options = { 
    weekday: 'long', 
    month: 'long', 
    day: 'numeric' 
    };

    const formattedDate = date.toLocaleDateString('en-US', options); // "Monday, April 6"
    //  console.log(formattedDate)

    cityNameEl.textContent = name
    dateEl.textContent = formattedDate
    descriptionEl.textContent = description
    tempEl.textContent = `${temp}°C`
    img.src = `https://openweathermap.org/img/wn/${icon}@4x.png`
    humidityEl.textContent = `${humidity}%`
    speedEl.textContent = `${speed} km/h`
    feelsLikeEl.textContent = `${feels_like}°C`


}

getWeatherData('madrid')