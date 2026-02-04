import React from 'react';
import styles from './AboutExplore.module.css';

import CardsGrid from './CardsGrid';

const AboutExplore = () => {
    return(
        <div className={styles.parent}>
            <p>EXPLORE MORE</p>
            <h3>Our International Packages</h3>
            <CardsGrid />
        </div>
    )
}

export default AboutExplore;