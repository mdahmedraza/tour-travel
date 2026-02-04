import React from 'react';
import styles from './ViewPackage.module.css';
import side from '../assets/homesidebanner1.png';
import Button from '../components/button/Button';

const ViewPackage = () => {
    return(
        <div className={styles.parent}>
            <div className={styles.left}>
                <img src={side} alt="image" />
            </div>
            <div className={styles.right}>
                <span>HONEYMOON SPECIALS</span>
                <h3>Our Romantic Tropical Destinations</h3>
                <p>Et labore harum non nobis ipsum eum molestias mollitia et corporis praesentium a laudantium internos. Non quis eius quo eligendi corrupti et fugiat nulla qui soluta recusandae in maxime quasi aut ducimus illum aut optio quibusdam!</p>
                <Button name="View Packages" />
            </div>
        </div>
    )
}

export default ViewPackage;