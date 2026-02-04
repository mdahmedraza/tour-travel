import React from 'react';
import styles from './FastAndEasy.module.css';
import side from '../assets/homesidebanner2.png';
import fast1 from '../assets/fast1.png';

const FastAndEasy = () => {
    return(
        <div className={styles.parent}>
            
            <div className={styles.right}>
                <span>Fast & Easy</span>
                <h3>Get Your Favourite Resort Bookings</h3>
                <FastAndEasyChild
                    image={fast1}
                    ttl="Choose Destination"
                    desc="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Urna, tortor tempus. "
                />
                <FastAndEasyChild
                    image={fast1}
                    ttl="Check Availability"
                    desc="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Urna, tortor tempus. "
                />
                <FastAndEasyChild
                    image={fast1}
                    ttl="Let’s Go"
                    desc="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Urna, tortor tempus. "
                />
            </div>
            <div className={styles.left}>
                <img src={side} alt="image" />
            </div>
        </div>
    )
}


const FastAndEasyChild = ({image, ttl, desc}) => {
    return(
        <div className={styles.small}>
            <img src={image} alt="img" />
            <div className={styles.small_right}>
                <h5>{ttl}</h5>
                <p>{desc}</p>
            </div>
        </div>
    )
}

export default FastAndEasy;