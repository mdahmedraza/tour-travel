import React from 'react';

import InformationHeader from './InformationHeader';
import TripDetails from './TripDetails';
import Gallery from './Gallery';

const Information = () => {
    return(
        <div style={{paddingRight: "10px"}}>
            <InformationHeader />
            <TripDetails />
            <Gallery />
        </div>
    )
}

export default Information;