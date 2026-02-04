import React from 'react';
import styles from './Gallery.module.css';

import ImageGrid from './ImageGrid';

const Gallery = () => {
    return(
        <div className={styles.parent}>
            <h1>From our gallery</h1>
            <p>Ex optio sequi et quos praesentium in nostrum labore nam rerum iusto aut magni nesciunt? 
                Quo quidem neque iste expedita est dolor similique ut quasi maxime ut deserunt autem At 
                praesentium voluptatem aut libero nisi. </p>
            <ImageGrid />
        </div>
    )
}

export default Gallery;