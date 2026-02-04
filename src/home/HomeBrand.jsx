import React from 'react';
import styles from './HomeBrand.module.css';
import b1 from '../assets/b1.png';

const HomeBrand = () => {
    return(
        <div className={styles.parent}>
            <img src={b1} alt="logo" style={{width: "110px", height: "auto"}} />
            <img src={b1} alt="logo" style={{width: "110px", height: "auto"}} />
            <img src={b1} alt="logo" style={{width: "110px", height: "auto"}} />
            <img src={b1} alt="logo" style={{width: "110px", height: "auto"}} />
            <img src={b1} alt="logo" style={{width: "110px", height: "auto"}} />
        </div>
    )
}

export default HomeBrand;