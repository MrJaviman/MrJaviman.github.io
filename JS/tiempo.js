const ciudad = 'Málaga'
const apiKey = '356f3909668f4457b4d175543260512'
const url = `https://api.weatherapi.com/v1/forecast.json?key=${apiKey}&q=${encodeURIComponent(ciudad)}&days=1&aqi=no&alerts=no`
const tiempoActual = document.querySelector('.currentWeather')
const forecastWeather = document.querySelector('.forecastWeather')

async function obtenerClima () {
    try {
        const response = await fetch(url)

        if (!response.ok) {
            throw new Error(`Error HTTP: ${response.status}`)
        }

        const data = await response.json()
        mostrarClimaActual(data)
        mostrarPrevision(data)
        console.log(data)
    } catch (error) {
        console.log('Algo ha fallado', error)
    }
}

function mostrarClimaActual(data) {
    tiempoActual.innerHTML = 
                `<h2>${data.location.name} / ${data.location.country}</h2>
                <p>${data.current.condition.text}</p>
                <div class='current-data'>
                    <div class='current-grades'>
                        <img class='weather-icon' src='https:${data.current.condition.icon}' alt='${data.current.condition.text}'>
                        <div>${data.current.temp_c}<img class= 'grades-icon' src='https://res.cloudinary.com/ukkgmy2j/image/upload/v1797013988/termometro.png' alt='grados'></div>
                    </div>
                        <ul>
                            <li>Precipitaciones: ${data.forecast.forecastday[0].day.daily_chance_of_rain} %</li>
                            <li>Humedad: ${data.current.humidity} %</li>
                            <li>Viento: ${data.current.wind_kph} Km/h</li>
                        </ul>
                </div>`
}

function mostrarPrevision (data) {
const horas = data.forecast.forecastday[0].hour
horas.forEach((hora) =>
forecastWeather.innerHTML += `<li class='forecast-grades'>
                    <span>${hora.time.slice(-5)}</span>
                    <img class='weather-icon' src='https:${hora.condition.icon}' alt='${hora.condition.text}'>
                    <p>${hora.temp_c} °C</p>
                    </span></span></li>`)
}

obtenerClima()