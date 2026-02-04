import React from 'react';

import AboutHero from '../about/AboutHero';
import AboutPromotion from '../about/AboutPromotion';
import AboutSmallBanner from '../about/AboutSmallBanner';
import AboutTrend from '../about/AboutTrend';
import AboutExplore from '../about/AboutExplore';

const About = () => {
    return(
        <div>
            <AboutHero />
            <AboutPromotion />
            <AboutSmallBanner />
            <AboutTrend />
            <AboutExplore />
        </div>
    )
}

export default About;