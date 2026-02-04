import React from 'react';
import styles from './PackageMain.module.css';

import PackageHeader from './PackageHeader';
import PackageContainer from './PackageContainer';

const PackageMain = () => {
    return(
        <div className={styles.parent}>
            <PackageHeader />
            <PackageContainer />
        </div>
    )
}

export default PackageMain;


