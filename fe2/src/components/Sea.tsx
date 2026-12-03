import {useState, useEffect} from 'react';
import './Layout.css';

interface SeaData {
    hours?: Array<{
        waterTemperature: Record<string, number>;
    }>;
}

const Sea = ({the_hour, serverURL}: {the_hour: number, serverURL: string}) => {

    const apiurl = serverURL + '/sea';

    const [sea, setSea] = useState<SeaData | null>(null);
    useEffect(() => {
        async function getData() {
            try {
                const response = await fetch(apiurl);
                const data = await response.json();
                setSea(data);
            } catch (error) {
                console.error("Failed to load sea data:", error);
            }
        };

        getData();
    }, [apiurl]);

    let waterTemp = '0.0';
    // let the_hour = new Date();
    // the_hour = the_hour.getHours();

    const seaHour = sea?.hours?.[the_hour];
    if (!seaHour) {
        console.log("Data not found")
    } else {
        // console.log("Data found")
        console.log(sea + ": "+the_hour)
        const wtemp = Object.values(seaHour.waterTemperature)
        // waterTemp=((tmp.meto+tmp.metno+tmp.sg)/3).toFixed(1)
        waterTemp = (wtemp.reduce((sum, tmp) => sum + tmp, 0) /wtemp.length).toFixed(1);
    }
   
    return (
        <>
            <div className='div-table-row'>
                <div className='seatemp'>
                    Sea: {waterTemp}&#8451;
                </div>
            </div>
        </>
    );
};

export default Sea;