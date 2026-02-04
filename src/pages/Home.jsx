import React from 'react';

import HomeBanner from '../home/HomeBanner';
import HomeBrand from '../home/HomeBrand';
import HomeCategory from '../home/HomeCategory';
import ViewPackage from '../home/ViewPackage';
import FastAndEasy from '../home/FastAndEasy';
import SmallBanner from '../home/SmallBanner';
import Promotion from '../home/Promotion';
import DoubleBanner from '../home/DoubleBanner';
import Trendy from '../home/Trendy';

const Home = () => {
    return(
        <div>
            <HomeBanner />
            <HomeBrand />
            <HomeCategory />
            <ViewPackage />
            <FastAndEasy />
            <SmallBanner />
            <Promotion />
            <DoubleBanner />
            <Trendy />
        </div>
    )
}

export default Home;