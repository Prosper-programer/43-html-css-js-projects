// --- CONFIGURATION ---
const apiKey = '55fe3486c4de3ead8a92d2ae034b8fb2'; // Your OpenWeather API key

// --- DOM ELEMENT SELECTIONS ---
// Containers for different UI states
const no_city_searched_containerEl = document.querySelector('.search_city_container');
const city_searched_containerEl = document.querySelector('.city_details');
const not_found_containerEl = document.querySelector('.notfound_image_container');
const loaderContainerEl = document.querySelector('.loader_container');

// Search and Header elements
const cityInputed = document.querySelector('.city_inputed');
const search_iconEl = document.querySelector('.fa-magnifying-glass');
const city_inputed_name = document.getElementById('city_name');
const current_dataEL = document.getElementById('current_date');

// Weather detail display elements
const degreeEl = document.querySelector('.degree');
const cloudsEl = document.querySelector('.clouds');
const humidityEl = document.querySelector('.humidity');
const windSpeedEl = document.querySelector('.wind_speed');
const mainIconEl = document.querySelector('.cloud i');
const forecastContainerEl = document.querySelector('.city_week_info_container');

// --- UI LOGIC ---

/**
 * Toggles visibility between different sections (Search prompt, Results, Error, or Loading)
 * @param {string} section - The identifier of the section to display
 */
const showSection = (section) => {

  // Array of the diffrent section that can be displayed
  const sections = [no_city_searched_containerEl, city_searched_containerEl, not_found_containerEl, loaderContainerEl];

  // Hide all sections and remove animation class
  sections.forEach(el => {
    if (el) {
      el.style.display = 'none';
      el.classList.remove('sections_animate');
      el.classList.remove('loader_animate');
    }
  });

  // Display the requested section with animation
  let activeEl; // variable that will store the current section
  let animationClass = 'sections_animate'; // variabel that store the section animation

  if (section === 'details') {
    activeEl = city_searched_containerEl;
    activeEl.style.display = 'flex';
  } else if (section === 'not_found') {
    activeEl = not_found_containerEl;
    activeEl.style.display = 'block';
  } else if (section === 'loading') {
    activeEl = loaderContainerEl;
    activeEl.style.display = 'flex';
    animationClass = 'loader_animate'; // Use specific animation for absolute centered loader
  } else {
    activeEl = no_city_searched_containerEl;
    activeEl.style.display = 'block';
  }

  // Trigger re-flow to restart animation
  if (activeEl) {
    void activeEl.offsetWidth;
    activeEl.classList.add(animationClass);
  }
};

/**
 * Mapping object that links weather conditions to FontAwesome icons and premium colors
 */
const weatherMapping = {
  'Clear': { icon: 'fa-sun', color: '#FFD700', bg: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1920&q=80' },
  'Clouds': { icon: 'fa-cloud', color: '#E0E0E0', bg: 'https://images.unsplash.com/photo-1501630834273-4b5604d2ee31?auto=format&fit=crop&w=1920&q=80' },
  'Rain': { icon: 'fa-cloud-showers-heavy', color: '#64B5F6', bg: 'https://images.unsplash.com/photo-1534274988757-a28bf1f539cf?auto=format&fit=crop&w=1920&q=80' },
  'Drizzle': { icon: 'fa-cloud-rain', color: '#90CAF9', bg: 'https://images.unsplash.com/photo-1541919329513-35f7af297129?auto=format&fit=crop&w=1920&q=80' },
  'Thunderstorm': { icon: 'fa-bolt', color: '#FFD54F', bg: 'https://images.unsplash.com/photo-1605727216801-e27ce1d0cc28?auto=format&fit=crop&w=1920&q=80' },
  'Snow': { icon: 'fa-snowflake', color: '#FFFFFF', bg: 'https://images.unsplash.com/photo-1491002052546-bf38f186af56?auto=format&fit=crop&w=1920&q=80' },
  'Mist': { icon: 'fa-smog', color: '#CFD8DC', bg: 'https://images.unsplash.com/photo-1485081666276-03f38c614d5e?auto=format&fit=crop&w=1920&q=80' },
  'Smoke': { icon: 'fa-smog', color: '#CFD8DC', bg: 'https://images.unsplash.com/photo-1485081666276-03f38c614d5e?auto=format&fit=crop&w=1920&q=80' },
  'Haze': { icon: 'fa-smog', color: '#CFD8DC', bg: 'https://images.unsplash.com/photo-1485081666276-03f38c614d5e?auto=format&fit=crop&w=1920&q=80' },
  'Dust': { icon: 'fa-smog', color: '#CFD8DC', bg: 'https://images.unsplash.com/photo-1485081666276-03f38c614d5e?auto=format&fit=crop&w=1920&q=80' },
  'Fog': { icon: 'fa-smog', color: '#CFD8DC', bg: 'https://images.unsplash.com/photo-1485081666276-03f38c614d5e?auto=format&fit=crop&w=1920&q=80' },
  'Sand': { icon: 'fa-smog', color: '#CFD8DC', bg: 'https://images.unsplash.com/photo-1485081666276-03f38c614d5e?auto=format&fit=crop&w=1920&q=80' },
  'Ash': { icon: 'fa-smog', color: '#CFD8DC', bg: 'https://images.unsplash.com/photo-1485081666276-03f38c614d5e?auto=format&fit=crop&w=1920&q=80' },
  'Squall': { icon: 'fa-smog', color: '#CFD8DC', bg: 'https://images.unsplash.com/photo-1485081666276-03f38c614d5e?auto=format&fit=crop&w=1920&q=80' },
  'Tornado': { icon: 'fa-tornado', color: '#B0BEC5', bg: 'https://images.unsplash.com/photo-1527482797697-8795b05a13fe?auto=format&fit=crop&w=1920&q=80' }
};

/**
 * Updates the main central weather icon with dynamic class, color, and glow
 * @param {string} condition - The main weather condition string (e.g., 'Clouds')
 */
const updateWeatherIcon = (condition) => {
  const mapping = weatherMapping[condition] || { icon: 'fa-cloud-sun', color: '#FFFFFF', bg: 'assets/bg.jpg' };

  // 1. Update main icon & glow
  mainIconEl.className = 'fas ' + mapping.icon;
  mainIconEl.style.color = mapping.color;
  mainIconEl.style.textShadow = `0 0 20px ${mapping.color}66`;

  // 2. Safety Condition: Test the background image URL before applying
  const img = new Image();
  img.src = mapping.bg;

  img.onload = () => {
    // If the image is found, apply it smoothly
    document.body.style.backgroundImage = `url('${mapping.bg}')`;
    document.body.style.backgroundColor = 'transparent';
  };

  img.onerror = () => {
    // If the image returns a 404, fallback to a premium dark color
    console.warn(`Background image not found for ${condition}. Falling back to default color.`);
    document.body.style.backgroundImage = 'assets/bg.jpg';
  };
};

/**
 * Filters the 5-day forecast (40 data points) and renders 1 card per day into the DOM
 * @param {Array} forecastList - The array of forecast objects from the API
 */
const renderForecast = (forecastList) => {
  forecastContainerEl.innerHTML = ''; // Clear previous cards

  // Filter for snapshots at roughly 12:00 PM to represent each day
  const dailyData = forecastList.filter(item => item.dt_txt.includes("12:00:00"));

  dailyData.forEach(item => {
    // Generate readable day name (e.g., 'Mon')
    const date = new Date(item.dt * 1000);
    const dayName = date.toLocaleDateString('en-US', { weekday: 'short' });
    const temp = Math.round(item.main.temp);
    const condition = item.weather[0].main;
    const mapping = weatherMapping[condition] || { icon: 'fa-cloud-sun', color: '#FFFFFF' };

    // Build the Card HTML string
    const forecastHTML = `
      <div class="city_week_info">
        <p class="day_name">${dayName}</p>
        <i class="fas ${mapping.icon}" style="color: ${mapping.color}; text-shadow: 0 0 10px ${mapping.color}66;"></i>
        <p class="degree">${temp}°C</p>
      </div>
    `;
    forecastContainerEl.insertAdjacentHTML('beforeend', forecastHTML); 
  });
};



/**
 * Fetches data from two OpenWeather API endpoints in parallel using Promise.all
 * @param {string} cityName - The name of the city to search for
 */
const fetchData = async (cityName) => {
  try {
    showSection('loading');

    // Execute both Current Weather and 5-Day Forecast requests simultaneously
    const [weatherRes, forecastRes] = await Promise.all([
      fetch(`https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${apiKey}&units=metric`),
      fetch(`https://api.openweathermap.org/data/2.5/forecast?q=${cityName}&appid=${apiKey}&units=metric`)
    ]);

    // Handle 404/API errors
    if (weatherRes.status === 404 || forecastRes.status === 404) {
      showSection('not_found');
      return;
    }

    const weatherData = await weatherRes.json();
    const forecastData = await forecastRes.json();

    // Verify successful response
    if (weatherData.cod === 200 || weatherData.cod === "200") {
      // 1. Update Current Weather UI
      city_inputed_name.textContent = weatherData.name;
      degreeEl.textContent = `${Math.round(weatherData.main.temp)}°C`;
      cloudsEl.textContent = weatherData.weather[0].main;
      updateWeatherIcon(weatherData.weather[0].main);
      humidityEl.textContent = `${weatherData.main.humidity}%`;

      // Calculate wind speed in km/h (m/s * 3.6)
      const windSpeedKmH = Math.round(weatherData.wind.speed * 3.6);
      windSpeedEl.textContent = `${windSpeedKmH} km/h`;

      // Update local date display
      const today = new Date();
      const options = { weekday: 'short', day: '2-digit', month: 'short' };
      current_dataEL.textContent = today.toLocaleDateString('en-US', options);

      // 2. Process and Render Weekly Forecast UI
      renderForecast(forecastData.list);

      showSection('details');
    } else {
      showSection('not_found');
    }
  } catch (error) {
    console.error("Error fetching data:", error);
    showSection('not_found');
  }
};

// --- EVENT HANDLERS ---

/**
 * Triggers the data fetch process based on the input value
 */
const handleSearch = () => {
  const cityName = cityInputed.value.trim();
  if (cityName !== '') {
    fetchData(cityName);
  } else {
    showSection('default');
  }
};

// Listen for the 'Enter' key inside the search input
cityInputed.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') {
    handleSearch();
  }
});

// Listen for a mouse click on the search magnifying glass icon
search_iconEl.addEventListener('click', () => {
  handleSearch();
});
