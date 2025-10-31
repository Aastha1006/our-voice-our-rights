import React, { useState, useEffect } from "react";
import data from "./data.json";
import "./App.css";

function App() {
  const [district, setDistrict] = useState("");
  const [info, setInfo] = useState(null);
  const [locationDetected, setLocationDetected] = useState(false);

  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          const { latitude, longitude } = pos.coords;
          // Approximate detection based on coordinates (for demo)
          if (
            latitude >= 22 &&
            latitude <= 24 &&
            longitude >= 76 &&
            longitude <= 78
          ) {
            setDistrict("Bhopal");
          } else if (
            latitude >= 22 &&
            latitude <= 24 &&
            longitude >= 74 &&
            longitude <= 76
          ) {
            setDistrict("Indore");
          } else if (
            latitude >= 23 &&
            latitude <= 24 &&
            longitude >= 79 &&
            longitude <= 81
          ) {
            setDistrict("Jabalpur");
          } else if (
            latitude >= 25 &&
            latitude <= 26 &&
            longitude >= 77 &&
            longitude <= 79
          ) {
            setDistrict("Gwalior");
          } else {
            setDistrict("Rewa");
          }
          setLocationDetected(true);
        },
        () => setLocationDetected(false)
      );
    }
  }, []);

  const handleShowData = () => {
    if (district && data[district]) {
      setInfo(data[district]);
    } else {
      setInfo(null);
    }
  };

  return (
    <div className="app">
      <h1> मनरेगा ट्रैकर / MGNREGA Tracker </h1>
      <p>
        अपने जिले की मनरेगा प्रगति देखें / Check your district's MGNREGA
        progress
      </p>

      {locationDetected ? (
        <p className="detected">📍 स्थान पहचाना गया: {district}</p>
      ) : (
        <p className="detected">📍 Select your district / अपना जिला चुनें</p>
      )}

      <select value={district} onChange={(e) => setDistrict(e.target.value)}>
        <option value="">जिला चुनें / Select District</option>
        <option value="Bhopal">भोपाल / Bhopal</option>
        <option value="Indore">इंदौर / Indore</option>
        <option value="Jabalpur">जबलपुर / Jabalpur</option>
        <option value="Gwalior">ग्वालियर / Gwalior</option>
        <option value="Rewa">रीवा / Rewa</option>
      </select>

      <button onClick={handleShowData}>जानकारी दिखाएं / Show Data</button>

      {info ? (
        <div className="card">
          <h2>{district} जिला / District</h2>
          <p>👷‍♂️ कुल मजदूर / Total Workers: {info.totalWorkers}</p>
          <p>🧑‍🔧 सक्रिय मजदूर / Active Workers: {info.activeWorkers}</p>
          <p>🏗️ चल रहे प्रोजेक्ट / Ongoing Projects: {info.projects}</p>
          <p>💰 आवंटित धन / Funds Allocated: {info.fundsAllocated}</p>
          <p>💸 उपयोग किया गया धन / Funds Used: {info.fundsUsed}</p>
        </div>
      ) : (
        <p>📊 जानकारी उपलब्ध नहीं / Data not available</p>
      )}
    </div>
  );
}

export default App;
