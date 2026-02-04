import React from 'react';
import styles from './HomeCategory.module.css';
import plan1 from '../assets/plan1.png';

const HomeCategory = () => {
    return(
        <div className={styles.parent}>
            <p>CATEGORY</p>
            <h3>We Offer Best Services</h3>
            <div className={styles.child}>
                <CategoryChild
                    image={plan1}
                    ttl="Guided Tours"
                    desc="sunt qui repellat saepe quo velit aperiam id aliquam placeat."
                />
                <CategoryChild
                    image={plan1}
                    ttl="Guided Tours"
                    desc="sunt qui repellat saepe quo velit aperiam id aliquam placeat."
                />
                <CategoryChild
                    image={plan1}
                    ttl="Guided Tours"
                    desc="sunt qui repellat saepe quo velit aperiam id aliquam placeat."
                />
                <CategoryChild
                    image={plan1}
                    ttl="Guided Tours"
                    desc="sunt qui repellat saepe quo velit aperiam id aliquam placeat."
                />
            </div>
        </div>
    )
}

const CategoryChild = ({image, ttl, desc}) => {
    return(
        <div className={styles.card}>
            <img src={image} alt="logo" />
            <p>{ttl}</p>
            <span>{desc}</span>
        </div>
    )
}

export default HomeCategory;

