import {useEffect, useState} from 'react';
import './Layout.css';
import type { WeatherData } from '../types';

interface MoonProps {
    theDay: number,
    serverURL: string;
}

const Moon = ({theDay,serverURL}: MoonProps) => {
    console.log("theDay: "+theDay);

    const apiurl = serverURL+"/weather";

    const [moon, setMoon] = useState<WeatherData | null>(null);
    useEffect(() => {
        async function getData() {
            try {
                const response = await fetch(apiurl);
                const data = await response.json();
                setMoon(data);
            } catch (error) {
                console.error("Failed to load moon data:", error);
            }
        };

        getData();
    }, [apiurl]);

    const dayForecast = moon?.forecast?.forecastday[theDay];
    if (!dayForecast) {
        return <h3>Waiting for moon data</h3>;
    }

    const moon_illum = dayForecast.astro.moon_illumination;
    let moonpic=import.meta.env.BASE_URL+"/images/moon_phases/"
    const moonLum = Math.round(moon_illum * .12);
    let moonLumSuffix = moonLum === 0 ? "" : `${moonLum}Z.jpg`;
    let pic_phase = dayForecast.astro.moon_phase.substring(0,7).toLowerCase();
    console.log(`PHASE: *${pic_phase}*`)
    console.log(`LUM: ${moonLumSuffix}`)
    console.log(`ASTROPHASE: ${dayForecast.astro.moon_phase}`)

    if (moonLum === 0) {
        pic_phase = "new";
    }
    if (pic_phase.includes("full")) {
        pic_phase = "full";
        moonLumSuffix = "Z.jpg";
    } else if (pic_phase.includes("new")) {
        pic_phase = "new";
        moonLumSuffix = "Z.jpg";
    } else if (pic_phase.includes("last q")) {
        pic_phase = "waning";
    } else if (pic_phase.includes("first q")) {
        pic_phase = "waxing";
    }

    pic_phase = pic_phase.trimEnd();
    moonpic = moonpic + pic_phase + moonLumSuffix;
    console.log("MOONPIC: "+moonpic);

    const moonrise = import.meta.env.BASE_URL+"/images/moonrise.svg";
    const moonset = import.meta.env.BASE_URL+"/images/moonset.svg";


    return (
        <>
            <div className='div-table moon'>
                <div className='div-table-row moon'>
                <img src={moonpic} alt={moonpic} width="60px" />
                </div>
                <div className='div-table-row moon'>
                <div className='div-table-col moon'>
                    Phase:
                </div>
                <div className='div-table-col moon'>
                    {dayForecast.astro.moon_phase}
                </div>
                </div>
                <div className='div-table-row moon'>
                <div className='div-table-col moon'>
                    Percent:
                </div>
                <div className='div-table-col moon'>
                    {moon_illum} %
                </div>
                </div>
                <div className='div-table-row moon'>
                <div className='div-table-col moon'>
                    <img src={moonrise} width="60px" alt="Rise" />
                </div>
                <div className='div-table-col moon'>
                    <img src={moonset} width="60px" alt="Set" />
                </div>
                </div>
                <div className='div-table-row moon'>
                <div className='div-table-col moon'>
                    {dayForecast.astro.moonrise}
                </div>
                <div className='div-table-col moon'>
                    {dayForecast.astro.moonset}
                </div>
                </div>
                <div className='div-table-row moon'>&nbsp;</div>
            </div>
        </>
    );
};

export default Moon;