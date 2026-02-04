import React from 'react';
import styles from './Promotion.module.css';

import Button from '../components/button/Button';

import tourplace1 from '../assets/tourplace1.png';

const Promotion = () => {
    return(
        <div className={styles.parent}>
            <span>PROMOTION</span>
            <h3>We Provide You Best Europe Sightseeing Tours</h3>
            <p>Et labore harum non nobis ipsum eum molestias mollitia et corporis praesentium a laudantium internos. Non quis eius quo eligendi corrupti et fugiat nulla qui soluta recusandae in maxime quasi aut ducimus illum aut optio quibusdam!</p>
            <Button name="View Packages" />
            <div className={styles.card_parent}>
                <PromotionChild
                    image={tourplace1}
                    price="$700"
                />
                <PromotionChild
                    image={tourplace1}
                    price="$800"
                />
                <PromotionChild
                    image={tourplace1}
                    price="$500"
                />
                <PromotionChild
                    image={tourplace1}
                    price="$400"
                />
            </div>
        </div>
    )
}

const PromotionChild = ({image, price}) => {
    return(
        <div className={styles.card}>
            <img src={image} alt="logo" />
            <label>{price}</label>
        </div>
    )
}

export default Promotion;