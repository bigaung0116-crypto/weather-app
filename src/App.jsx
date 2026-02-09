// ပုံမှန် link တွေအစား ဒါလေးကို ပြောင်းထည့်ပါ
const getBgUrl = (weatherType, cityName) => {
  return `https://images.unsplash.com/photo-1504608524841-42fe6f032b4b?auto=format&fit=crop&w=1200&q=80&${weatherType},${cityName}`;
};
import React, { useState } from 'react'

const bgImages = {
  clear: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=1200&q=80",
  rain: "https://images.unsplash.com/photo-1534274988757-a28bf1a57c17?auto=format&fit=crop&w=1200&q=80",
  drizzle: "https://images.unsplash.com/photo-1541339905195-03f444a14071?auto=format&fit=crop&w=1200&q=80",
  clouds: "https://images.unsplash.com/photo-1483977399921-6cf3832f79a6?auto=format&fit=crop&w=1200&q=80",
  snow: "https://images.unsplash.com/photo-1483664852095-d6cc6870702d?auto=format&fit=crop&w=1200&q=80",
  thunderstorm: "https://images.unsplash.com/photo-1605727282302-24c74420ed3c?auto=format&fit=crop&w=1200&q=80",
  mist: "https://images.unsplash.com/photo-1543968332-f99478b1ebdc?auto=format&fit=crop&w=1200&q=80",
  default: "https://images.unsplash.com/photo-1504608524841-42fe6f032b4b?auto=format&fit=crop&w=1200&q=80"
};

function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const apiKey = "38452ea58bdc83fd0c1577855d2aaae5"; 

  const fetchWeather = async () => {
    if (!city) return;

    try {
      const url = `https://api.openweathermap.org/data/2.5/weather?q=${city.trim()}&appid=${apiKey}&units=metric`;
      const response = await fetch(url);
      const data = await response.json();
      
      if (data.cod === 200) {
        // --- ဒီနေရာမှာ Console ထုတ်ကြည့်ပါမယ် ---
        const weatherType = data.weather[0].main.toLowerCase();
        console.log("1. API ကနေရတဲ့ စာသား:", data.weather[0].main);
        console.log("2. စာလုံးအသေးပြောင်းလိုက်တာ:", weatherType);
        console.log("3. အသုံးပြုမယ့် Image Link:", bgImages[weatherType] || bgImages.default);
        
        setWeather(data);
      } else {
        alert(`Error: ${data.message}`); 
      }
    } catch (error) {
      console.error("Network Error:", error);
    }
  };

  // Background ပုံကို သတ်မှတ်ခြင်း
  const currentBg = weather 
    ? (bgImages[weather.weather[0].main.toLowerCase()] || bgImages.default) 
    : bgImages.default;

  return (
    <div 
  className="min-h-screen w-full bg-cover bg-center flex items-center justify-center p-4 transition-all duration-1000 bg-slate-900"
  style={{ 
    backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.4)), url(${
      weather 
      ? `https://source.unsplash.com/1600x900/?${weather.weather[0].main},${weather.name}` 
      : "https://images.unsplash.com/photo-1504608524841-42fe6f032b4b?auto=format&fit=crop&w=1200&q=80"
    })`
  }}
>
      <div className="bg-white/10 backdrop-blur-md rounded-3xl p-8 shadow-2xl w-full max-w-md border border-white/20 text-white">
        
        <div className="flex gap-2 mb-8">
          <input 
            type="text" 
            value={city}
            onKeyDown={(e) => e.key === 'Enter' && fetchWeather()}
            onChange={(e) => setCity(e.target.value)}
            placeholder="Search city..." 
            className="flex-1 bg-white/20 border-none rounded-xl px-4 py-2 text-white placeholder-white/70 outline-none"
          />
          <button onClick={fetchWeather} className="bg-white/30 px-5 py-2 rounded-xl">Search</button>
        </div>

        {weather ? (
          <div className="text-center animate-fade-in">
            <h1 className="text-4xl font-bold">{weather.name}</h1>
            <p className="text-lg opacity-80 uppercase">{weather.weather[0].description}</p>
            <img 
              src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@4x.png`}
              alt="icon"
              className="mx-auto w-32"
            />
            <p className="text-7xl font-bold mb-6">{Math.round(weather.main.temp)}°C</p>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-black/20 p-4 rounded-2xl text-center">
                <p className="text-xs opacity-70">Humidity</p>
                <p className="text-xl font-bold">{weather.main.humidity}%</p>
              </div>
              <div className="bg-black/20 p-4 rounded-2xl text-center">
                <p className="text-xs opacity-70">Wind Speed</p>
                <p className="text-xl font-bold">{weather.wind.speed} m/s</p>
              </div>
            </div>
          </div>
        ) : (
          <div className="text-center py-10">
            <p className="text-xl opacity-80">Check the weather!</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default App