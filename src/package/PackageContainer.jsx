import React from 'react';
import styles from './PackageContainer.module.css';

import PackageCard from './PackageCard';
import PackageForm from './PackageForm';

const PackageContainer = () => {
    return (
        <div className={styles.parent}>
            <PackageCard />
            <PackageForm />
        </div>
    )
}

export default PackageContainer;


