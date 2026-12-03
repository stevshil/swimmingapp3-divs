import { useState, useEffect } from 'react';
// import { format } from 'date-fns';
import './Layout.css';
import './Tide.css';
import { FaSortAmountUp, FaSortAmountDownAlt } from "react-icons/fa";
import type { TideRecord } from '../types';

interface TideProps {
    theDay: number,
    serverURL: string;
}

const Tide = ({theDay,serverURL}: TideProps) => {
    const apiurl = serverURL+'/tide';
    console.log("TIDE URL: "+apiurl);
    console.log("Tide DATE: " + theDay);

    const [tide, setTide] = useState<TideRecord | null>(null);
    useEffect(() => {
        async function getData() {
            try {
                // let response = await fetch(apiurl+'/tide/'+theDate);
                const response = await fetch(apiurl);
                const data = await response.json();
                setTide(data);
            } catch (error) {
                console.error("Failed to load tide data:", error);
            }
        };

        getData();
    }, [apiurl]);

    const tideData = tide?.tide[theDay]?.data;
    if (!tideData) {
        return (
            <div className='div-table'>
                <div className='div-table-row'>
                    <div className='div-table-col-max' key="waiting">
                        <h3>Waiting for tide data</h3>
                    </div>
                </div>
            </div>
        );
    }

    console.log("TIDE: " + JSON.stringify(tideData, null, 2));
    const info = tideData.map(([type, time, height]) => ({ type, time, height }));
    console.log("Tide found: " + info[0].type + " " + info[0].time + " " + info[0].height);

    return (
        <>
                <div className='div-table'>
                    <div className='div-table-row'>
                        <div className='div-table-col-left table-header' key="type">
                            Type
                        </div>
                        <div className='div-table-col-left table-header' key="time">
                            Time
                        </div>
                        <div className='div-table-col-left table-header' key="height">
                            Height
                        </div>
                    </div>
                    {info.map((info, index) => (
                        <div className='div-table-row' key={index}>
                            <div className='div-table-col-left' key={`${index}-type`}>
                                {/* {info.type} */}
                                {info.type === "High" ? <span className="high">High </span> : <span className="low">Low </span>}
                                {info.type === "High" ? <FaSortAmountUp className="FaSortAmountUp" /> : <FaSortAmountDownAlt className="FaSortAmountDownAlt" />}
                            </div>
                            <div className='div-table-col-left' key={`${index}-time`}>
                                {info.time}
                            </div>
                            <div className='div-table-col-left' key={`${index}-height`}>
                                {info.height}
                            </div>
                        </div>
                    ))}
                </div>
        </>
    );
};

export default Tide;