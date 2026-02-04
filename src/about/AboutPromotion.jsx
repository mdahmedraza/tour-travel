import React from 'react';
import styles from './AboutPromotion.module.css';
import seaview from '../assets/seaview.png';
import Button from '../components/button/Button';

const AboutPromotion = () => {
    return(
        <div className={styles.parent}>
            <div className={styles.right}>
                <span>PROMOTION</span>
                <h3>We Provide You Best Europe Sightseeing Tours</h3>
                <p>Et labore harum non nobis ipsum eum molestias mollitia et corporis praesentium a laudantium internos. Non quis eius quo eligendi corrupti et fugiat nulla qui soluta recusandae in maxime quasi aut ducimus illum aut optio quibusdam!</p>
                <Button name="View Packages" />
            </div>
            <div className={styles.left}>
                <img src={seaview} alt="image" />
            </div>
        </div>
    )
}

export default AboutPromotion;