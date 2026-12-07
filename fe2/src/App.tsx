import {useEffect, useState, useRef} from 'react';
import { format } from 'date-fns';
import './App.css';
import Header from './components/Header';
import Weather from './components/Weather';
import Tide from './components/Tide';
import Alerts from './components/Alerts';
import Moon from './components/Moon';
import Sun from './components/Sun';
import './components/Tables.css';
import plus from './images/up.png';
import minus from './images/down.png';
import now from './images/now.png';
import help from './images/help.png';
import SAS from './components/SAS';
import Southern from './components/Southern';

// App currently only deals with 3 day

interface RuntimeConfig {
  sewageUrl: string;
}

function isRuntimeConfig(value: unknown): value is RuntimeConfig {
  return (
    typeof value === 'object' &&
    value !== null &&
    'sewageUrl' in value &&
    typeof value.sewageUrl === 'string' &&
    value.sewageUrl.trim() !== ''
  );
}

const App = () => {

  const disclaimerDialog = useRef<HTMLDialogElement>(null);

  function setAllDatesNow() {
    setHour(today.getHours());
    setDate(format(today,"yyyy-MM-dd"));
    setDay(0);
  }

  const today = new Date();

  const [hour,setHour] = useState<number>(today.getHours());
  const [theDate,setDate] = useState<string>(format(today,"yyyy-MM-dd"));
  const [theDay,setDay] = useState<number>(0);
  const [sewageUrl, setSewageUrl] = useState<string | null>(null);
  const [configError, setConfigError] = useState(false);

  useEffect(() => {
    let cancelled = false;

    async function loadRuntimeConfig() {
      try {
        const baseUrl = import.meta.env.BASE_URL.endsWith('/')
          ? import.meta.env.BASE_URL
          : `${import.meta.env.BASE_URL}/`;

        const response = await fetch(`${baseUrl}config.json`, {
          cache: 'no-store',
        });
        if (!response.ok) {
          throw new Error(`Runtime config request failed: ${response.status}`);
        }

        const config: unknown = await response.json();
        if (!isRuntimeConfig(config)) {
          throw new Error('Runtime config must contain a non-empty sewageUrl');
        }

        if (!cancelled) {
          setSewageUrl(config.sewageUrl.replace(/\/+$/, ''));
        }
      } catch (error) {
        console.error('Failed to load runtime config:', error);
        if (!cancelled) {
          setConfigError(true);
        }
      }
    }

    loadRuntimeConfig();
    return () => {
      cancelled = true;
    };
  }, []);

    if ( hour > 23 ) {
      setHour(0);
      if ( theDay < 2 ) {
        setDay(theDay+1);
        const newDate = new Date(theDate);
        newDate.setDate(newDate.getDate() + 1);
        console.log("NEW DATE: "+format(newDate,"yyyy-MM-dd"))
        setDate(format(newDate,"yyyy-MM-dd"));
      }
    }

    if ( hour < 0 ) {
      setHour(23);
      if ( theDay > 0 ) {
        setDay(theDay-1);
        const newDate2 = new Date(theDate);
        newDate2.setDate(newDate2.getDate() - 1);
        setDate(format(newDate2,"yyyy-MM-dd"));
      }
    }


  console.log("APP Date: "+theDate);
  console.log("APP Day: "+theDay);
  console.log("APP hour: "+hour);

  return (
    <>
    <div className="App">
      <div className="home-container">
        <header>
          <title>Folkestone Weather</title>
          <meta property="og:title" content="Folkestone Weather" />
        </header>
        <Header />
        <div className="main-row">
            <div className="controls">
              <h4>Change Hour</h4>
              <img src={plus} onClick={() => setHour(hour+1)} alt="Plus" width="75%" />
              <br/>
              <img src={now} onClick={() => setAllDatesNow()} alt="Now" width="75%" />
              <br/>
              <img src={minus} onClick={() => setHour(hour-1)} alt="Minus" width="75%" />
              <br/>
              &nbsp;
              <button type="button" className="help-button" aria-label="Show disclaimer" onClick={() => disclaimerDialog.current?.showModal()}>
                <img src={help} alt="" width="75%" />
              </button>

              <dialog ref={disclaimerDialog} aria-labelledby="disclaimer-title">
                <h2 id="disclaimer-title">Disclaimer</h2>
                <p>
                  This application is for information only.<br/>
                  The information supplied is best effort.<br/>
                  Please check the sewage status links;<br/><br/>
                  <Southern /><br/>
                  <SAS />
                </p>
                <button type="button" onClick={() => disclaimerDialog.current?.close()}>Close</button>
              </dialog>
            </div>
          <div>
            <Weather theHour={hour} theDay={theDay} serverURL={import.meta.env.VITE_SERVER_API_URL} />
            <Tide theDay={theDay} serverURL={import.meta.env.VITE_SERVER_API_URL} />
            {configError ? (
              <h3 role="alert">Unable to load sewage configuration</h3>
            ) : sewageUrl ? (
              <Alerts serverURL={sewageUrl} />
            ) : (
              <h3>Loading sewage configuration</h3>
            )}
            <Moon theDay={theDay} serverURL={import.meta.env.VITE_SERVER_API_URL} />
            <Sun theDay={theDay} serverURL={import.meta.env.VITE_SERVER_API_URL} />
          </div>
        </div>
      </div>
    </div>
    </>
  );
}

export default App;
