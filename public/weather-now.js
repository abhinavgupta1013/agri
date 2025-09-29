document.addEventListener('DOMContentLoaded', function() {
    // Mapbox API key for maps
    const mapboxApiKey = 'pk.eyJ1IjoiYWxleGNoYW4xMiIsImEiOiJjbWcyaDYxamMwdmthMmtxd29mbnRiOXlzIn0.W9KJA_b7uAvAShxEwhjM2g';
    
    // Get user's location using browser geolocation API instead of Google Maps
    function getWeatherData() {
        // Default to Nashik if geolocation fails
        const defaultLocation = { lat: 19.9975, lon: 73.7898 }; // Nashik coordinates
        
        // Use browser's geolocation API instead of Google Maps
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(
                (position) => {
                    const coords = {
                        lat: position.coords.latitude,
                        lon: position.coords.longitude
                    };
                    fetchWeatherData(coords);
                    displayMap(coords); // Display the map with the location
                },
                (error) => {
                    console.log('Geolocation error:', error);
                    // Fall back to default location if geolocation fails
                    fetchWeatherData(defaultLocation);
                    displayMap(defaultLocation); // Display the map with default location
                }
            );
        } else {
            console.log('Geolocation not supported');
            // Fall back to default location if geolocation not supported
            fetchWeatherData(defaultLocation);
            displayMap(defaultLocation); // Display the map with default location
        }
    }
    
    // Fetch weather data from Open-Meteo API
    function fetchWeatherData(coords) {
        // Updated URL to include hourly forecast data
        const url = `https://api.open-meteo.com/v1/forecast?latitude=${coords.lat}&longitude=${coords.lon}&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code,pressure_msl&hourly=temperature_2m,weather_code,precipitation_probability&timezone=auto`;
        
        fetch(url)
            .then(response => {
                if (!response.ok) {
                    throw new Error('Weather data not available');
                }
                return response.json();
            })
            .then(data => {
                updateWeatherUI(data, coords);
                updateForecastUI(data); // Update the forecast UI with hourly data
            })
            .catch(error => {
                console.error('Error fetching weather data:', error);
                displayError('Could not load weather data');
            });
    }
    
    // Display Mapbox Map with location marker
    function displayMap(coords) {
        const mapEmbed = document.getElementById('mapEmbed');
        if (!mapEmbed) return;
        
        // Clear previous content
        mapEmbed.innerHTML = '';
        
        // Create a div for the Mapbox map
        const mapContainer = document.createElement('div');
        mapContainer.id = 'mapbox-container';
        mapContainer.style.width = '100%';
        mapContainer.style.height = '100%';
        mapEmbed.appendChild(mapContainer);
        
        // Add Mapbox GL JS if not already loaded
        if (!document.getElementById('mapbox-gl-js')) {
            const mapboxScript = document.createElement('script');
            mapboxScript.id = 'mapbox-gl-js';
            mapboxScript.src = 'https://api.mapbox.com/mapbox-gl-js/v2.14.1/mapbox-gl.js';
            document.head.appendChild(mapboxScript);
            
            const mapboxCss = document.createElement('link');
            mapboxCss.rel = 'stylesheet';
            mapboxCss.href = 'https://api.mapbox.com/mapbox-gl-js/v2.14.1/mapbox-gl.css';
            document.head.appendChild(mapboxCss);
            
            // Initialize map after script loads
            mapboxScript.onload = function() {
                initializeMapbox(coords, mapContainer);
            };
        } else {
            // If script already loaded, initialize map directly
            initializeMapbox(coords, mapContainer);
        }
    }
    
    // Initialize Mapbox map
    function initializeMapbox(coords, container) {
        if (!window.mapboxgl) {
            console.error('Mapbox GL JS not loaded');
            return;
        }
        
        mapboxgl.accessToken = mapboxApiKey;
        
        const map = new mapboxgl.Map({
            container: container.id,
            style: 'mapbox://styles/mapbox/streets-v12',
            center: [coords.lon, coords.lat],
            zoom: 12
        });
        
        // Add navigation controls
        map.addControl(new mapboxgl.NavigationControl(), 'top-right');
        
        // Add marker at location
        new mapboxgl.Marker()
            .setLngLat([coords.lon, coords.lat])
            .addTo(map);
    }
    
    // Update the UI with weather data
    function updateWeatherUI(data, coords) {
        // Get location name from coordinates (reverse geocoding would be ideal here)
        // For now, just show coordinates
        document.getElementById('nowLocation').textContent = `${coords.lat.toFixed(2)}, ${coords.lon.toFixed(2)}`;
        
        // Update temperature
        document.getElementById('nowTemp').textContent = Math.round(data.current.temperature_2m) + '°';
        // Open-Meteo doesn't provide feels_like directly, so we'll use the actual temperature
        document.getElementById('nowFeels').textContent = Math.round(data.current.temperature_2m) + '°';
        
        // Update condition based on weather code
        const weatherCondition = getWeatherCondition(data.current.weather_code);
        document.getElementById('nowCondition').textContent = weatherCondition;
        
        // For min/max we'd need hourly data analysis, using current for now
        document.getElementById('nowHigh').textContent = Math.round(data.current.temperature_2m) + '°';
        document.getElementById('nowLow').textContent = Math.round(data.current.temperature_2m) + '°';
        
        // Update details
        document.getElementById('nowHumidity').textContent = data.current.relative_humidity_2m + '%';
        document.getElementById('nowWind').textContent = Math.round(data.current.wind_speed_10m) + ' km/h';
        document.getElementById('nowPressure').textContent = data.current.pressure_msl + ' hPa';
        
        // Update weather icon
        const iconElement = document.querySelector('.icon-block i');
        const weatherIcon = getWeatherIcon(data.current.weather_code);
        iconElement.className = `fa-solid ${weatherIcon} fa-4x`;
        
        // Show the weather card
        document.querySelector('.weather-now').classList.add('loaded');
    }
    
    // Update the forecast UI with hourly data
    function updateForecastUI(data) {
        const forecastStrip = document.getElementById('hourlyForecast');
        if (!forecastStrip) return;
        
        // Clear previous forecast
        forecastStrip.innerHTML = '';
        
        // Get the next 24 hours of data (24 entries)
        const hourlyData = {
            time: data.hourly.time.slice(0, 24),
            temp: data.hourly.temperature_2m.slice(0, 24),
            weatherCode: data.hourly.weather_code.slice(0, 24),
            precipProb: data.hourly.precipitation_probability.slice(0, 24)
        };
        
        // Create forecast cards for each hour
        hourlyData.time.forEach((time, index) => {
            // Format the time (e.g., "3 PM")
            const dateObj = new Date(time);
            const hour = dateObj.getHours();
            const formattedHour = hour === 0 ? '12 AM' : hour === 12 ? '12 PM' : hour > 12 ? `${hour - 12} PM` : `${hour} AM`;
            
            // Get weather icon and temperature
            const weatherIcon = getWeatherIcon(hourlyData.weatherCode[index]);
            const temp = Math.round(hourlyData.temp[index]);
            const precipProb = hourlyData.precipProb[index];
            
            // Create forecast card
            const hourCard = document.createElement('div');
            hourCard.className = 'hour-card';
            hourCard.innerHTML = `
                <div class="hour">${formattedHour}</div>
                <div class="icon"><i class="fa-solid ${weatherIcon}"></i></div>
                <div class="temp">${temp}°</div>
                <div class="precip">${precipProb}%</div>
            `;
            
            forecastStrip.appendChild(hourCard);
        });
    }
    
    // Map Open-Meteo weather codes to conditions
    function getWeatherCondition(code) {
        // WMO Weather interpretation codes (WW)
        // https://open-meteo.com/en/docs
        if (code === 0) return 'Clear Sky';
        if (code === 1) return 'Mainly Clear';
        if (code === 2) return 'Partly Cloudy';
        if (code === 3) return 'Overcast';
        if (code >= 45 && code <= 48) return 'Fog';
        if (code >= 51 && code <= 55) return 'Drizzle';
        if (code >= 56 && code <= 57) return 'Freezing Drizzle';
        if (code >= 61 && code <= 65) return 'Rain';
        if (code >= 66 && code <= 67) return 'Freezing Rain';
        if (code >= 71 && code <= 77) return 'Snow';
        if (code >= 80 && code <= 82) return 'Rain Showers';
        if (code >= 85 && code <= 86) return 'Snow Showers';
        if (code >= 95 && code <= 99) return 'Thunderstorm';
        return 'Unknown';
    }
    
    // Map Open-Meteo weather codes to Font Awesome icons
    function getWeatherIcon(code) {
        // Clear
        if (code === 0) return 'fa-sun';
        // Mainly Clear
        if (code === 1) return 'fa-sun';
        // Partly Cloudy
        if (code === 2) return 'fa-cloud-sun';
        // Overcast
        if (code === 3) return 'fa-cloud';
        // Fog
        if (code >= 45 && code <= 48) return 'fa-smog';
        // Drizzle
        if (code >= 51 && code <= 57) return 'fa-cloud-rain';
        // Rain
        if (code >= 61 && code <= 67) return 'fa-cloud-showers-heavy';
        // Snow
        if (code >= 71 && code <= 77) return 'fa-snowflake';
        // Rain Showers
        if (code >= 80 && code <= 82) return 'fa-cloud-rain';
        // Snow Showers
        if (code >= 85 && code <= 86) return 'fa-snowflake';
        // Thunderstorm
        if (code >= 95 && code <= 99) return 'fa-bolt';
        // Default
        return 'fa-cloud-sun';
    }
    
    // Display error message
    function displayError(message) {
        const weatherNowBody = document.querySelector('.weather-now-body');
        if (weatherNowBody) {
            weatherNowBody.innerHTML = `<div class="error-message"><i class="fa-solid fa-triangle-exclamation"></i><p>${message}</p></div>`;
        }
    }
    
    // Initialize
    getWeatherData();
    
    // Refresh weather data every 10 minutes
    setInterval(getWeatherData, 600000);
});