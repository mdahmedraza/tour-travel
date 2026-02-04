import React from 'react';
import styles from './InformationHeader.module.css';
import { HiSlash } from "react-icons/hi2";
import { FaStar } from "react-icons/fa";

const InformationHeader = () => {
    return(
        <div className={styles.parent}>
            <div className={styles.first}>
                <h3>Switzerland</h3>
                <p>1,000 $</p>
                <HiSlash size={30} />
                <span>Per Couple</span>
            </div>
            <div className={styles.second}>
                <div className={styles.stars}>
                    <FaStar size={15} color="#FFBA0A" />
                    <FaStar size={15} color="#FFBA0A" />
                    <FaStar size={15} color="#FFBA0A" />
                    <FaStar size={15} color="#FFBA0A" />
                    <FaStar size={15} color="#FFBA0A" />
                </div>
                <p>(2.3k review)</p>
            </div>
            <p className={styles.third}>Ex optio sequi et quos praesentium in nostrum labore nam rerum iusto aut 
                magni nesciunt? Quo quidem neque iste expedita est dolor similique ut quasi 
                maxime ut deserunt autem At praesentium voluptatem aut libero nisi. 
                Et eligendi sint ab cumque veritatis aut provident aliquam. Aut aspernatur 
                consequuntur eum quaerat distinctio ut inventore aliquid et quasi alias ut 
                rerum suscipit et nihil deleniti. Ex optio sequi et quos praesentium in 
                nostrum labore nam rerum iusto aut magni nesciunt? Quo quidem neque iste 
                expedita est dolor similique ut quasi maxime ut deserunt autem At 
                praesentium voluptatem aut libero nisi. Et eligendi sint ab cumque veritatis 
                aut provident aliquam. Aut aspernatur consequuntur eum quaerat distinctio ut 
                inventore aliquid et quasi alias ut rerum suscipit et nihil deleniti.</p>
        </div>
    )
}

export default InformationHeader;