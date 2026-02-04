import React from 'react';
import styles from './InfoContainer.module.css';
import banner from '../assets/banner.png';

import InfoForm from './InfoForm';
import Information from '../information/Information';

const InfoContainer = () => {
    return (
        <div className={styles.parent}>
            <div className={styles.left}>
                <Information />
            </div>
            <div className={styles.right}>
                <InfoForm />
                <img src={banner} alt="banner" style={{width: "100%", height: "auto"}} />
            </div>
        </div>
    )
}

export default InfoContainer;

