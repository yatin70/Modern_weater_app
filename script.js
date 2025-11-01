const apiKey = 'a369b003f764c3c996b8ccbb5c218528'; // Replace with your actual API key from OpenWeatherMap
        const searchBtn = document.getElementById('search-btn');
        const cityInput = document.getElementById('city-input');
        const weatherCard = document.getElementById('weather-card');
        const loading = document.getElementById('loading');
        const error = document.getElementById('error');
        const weatherIcon = document.getElementById('weather-icon');
        const temperature = document.getElementById('temperature');
        const condition = document.getElementById('condition');
        const humidity = document.getElementById('humidity');
        const wind = document.getElementById('wind');

        // Weather icon mapping (using emojis for simplicity)
        const iconMap = {
            '01d': '☀️', // clear sky day
            '01n': '🌙', // clear sky night
            '02d': '⛅', // few clouds day
            '02n': '☁️', // few clouds night
            '03d': '☁️', // scattered clouds
            '03n': '☁️',
            '04d': '☁️', // broken clouds
            '04n': '☁️',
            '09d': '🌧️', // shower rain
            '09n': '🌧️',
            '10d': '🌦️', // rain day
            '10n': '🌧️', // rain night
            '11d': '⛈️', // thunderstorm
            '11n': '⛈️',
            '13d': '❄️', // snow
            '13n': '❄️',
            '50d': '🌫️', // mist
            '50n': '🌫️'
        };

        searchBtn.addEventListener('click', () => {
            const city = cityInput.value.trim();
            if (city) {
                fetchWeather(city);
            }
        });

        cityInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                const city = cityInput.value.trim();
                if (city) {
                    fetchWeather(city);
                }
            }
        });

        async function fetchWeather(city) {
            // Hide card and error, show loading
            weatherCard.style.display = 'none';
            error.style.display = 'none';
            loading.style.display = 'block';

            try {
                const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`);
                const data = await response.json();

                if (response.ok) {
                    // Update UI with data
                    weatherIcon.textContent = iconMap[data.weather[0].icon] || '☀️';
                    temperature.textContent = `${Math.round(data.main.temp)}°C`;
                    condition.textContent = data.weather[0].description.charAt(0).toUpperCase() + data.weather[0].description.slice(1);
                    humidity.textContent = `${data.main.humidity}%`;
                    wind.textContent = `${data.wind.speed} m/s`;

                    // Show card, hide loading
                    loading.style.display = 'none';
                    weatherCard.style.display = 'block';
                } else {
                    throw new Error('City not found');
                }
            } catch (err) {
                // Show error, hide loading
                loading.style.display = 'none';
                error.style.display = 'block';
            }
        }