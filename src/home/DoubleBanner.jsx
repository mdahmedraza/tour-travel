import React from 'react';
import styles from './DoubleBanner.module.css';

const DoubleBanner = () => {
    return(
        <div className={styles.parent}>
            <div className={styles.left}>
                <span>PROMOTION</span>
                <h3>Explore Nature</h3>
                <button>View Packages</button>
            </div>
            <div className={styles.left}>
                <span>PROMOTION</span>
                <h3>Explore Nature</h3>
                <button>View Packages</button>
            </div>
        </div>
    )
}



export default DoubleBanner;