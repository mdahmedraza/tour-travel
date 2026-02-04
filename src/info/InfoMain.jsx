import React from 'react';
import styles from './InfoMain.module.css';

import InfoHeader from './InfoHeader';
import InfoContainer from './InfoContainer';

const PackageMain = () => {
    return(
        <div className={styles.parent}>
            <InfoHeader />
            <InfoContainer />
        </div>
    )
}

export default PackageMain;
