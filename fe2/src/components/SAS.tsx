import {Component} from 'react';
import './Layout.css';

class SAS extends Component {
    render() {
        return (
            <>
                <div style={{ textAlign: 'center' }} id="sas">
                    <button className="threeD-button" onClick={() => window.open("https://www.sas.org.uk/sewage-map/")}>Surfers Agains Sewage</button>
                </div>
            </>
        );
    };
};

export default SAS;