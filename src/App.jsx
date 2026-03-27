import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import logoimg from './assets/logo.png'
import './App.css'

function App() {
  const [registrations, setRegistrations] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  
  const fetchRegistrations = async () => {
    setLoading(true);
    setError("");

    try {
      const response = await fetch("http://localhost:5186/CourseRegistration", {
      headers: {
        "X-Konstnar-API-Key": "9FF49825A037427686BBA40294343FB6"
      }
    });

    if (!response.ok) {
      throw new Error("Misslyckades att hämta kursregistreringar");
    }

    const data = await response.json();

    if (data.length === 0) {
      throw new Error("Inga kursregistreringar hittades");
    }

    const randomIndex = Math.floor(Math.random() * data.length);
    const randomRegistration = data[randomIndex].id;

    const singleResponse = await fetch(`http://localhost:5186/CourseRegistration/${randomRegistration}`, {
      headers: {
        "X-Konstnar-API-Key": "9FF49825A037427686BBA40294343FB6"
      }
    });

    if (!singleResponse.ok) {
      throw new Error(`Misslyckades att hämta kursregistrering med id ${randomRegistration}`);
    }
    
    const singleData = await singleResponse.json();
    setRegistrations(singleData);
  } catch (error) {
    setError(error.message);
  } finally {
    setLoading(false);
  }
  };  

  return (
    <>
      <section id="center">
        <div className="app-card">
          <div className="hero">
            <img
              src={logoimg}
              className="base"
              width="170"
              height="179"
              alt="University Logo"
            />
          </div>

          <div className="intro-text">
            <h1>CourseRegistration</h1>
            <p>Klicka på knappen för att visa en slumpmässig kursregistrering.</p>
          </div>

          <button className="counter" onClick={fetchRegistrations}>
            Hämta registrering
          </button>

          {loading && <p className="status-message">Laddar...</p>}
          {error && <p className="error-message">{error}</p>}

          {registrations && (
            <div className="registration-container">
              <h2>Registrering</h2>

              <div className="registration-row">
                <span className="label">Student</span>
                <span className="value">{registrations.studentId}</span>
              </div>

              <div className="registration-row">
                <span className="label">Kurs</span>
                <span className="value">{registrations.courseOfferingId}</span>
              </div>

              <div className="registration-row">
                <span className="label">Status</span>
                <span className="value">{registrations.isRegistered}</span>
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}

export default App;
