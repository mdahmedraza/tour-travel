import React from 'react';
import styles from './PackageHeader.module.css';

import { BsCalendarDate, BsDownload, BsUpload } from "react-icons/bs";
import { BiEditAlt } from "react-icons/bi";

const PackageHeader = () => {
    return (
        <div className={styles.parent}>
            <PackageHeaderChild ttl="Date" icon={<BsCalendarDate />} />
            <PackageHeaderChild ttl="price low to High" icon={<BsDownload />} />
            <PackageHeaderChild ttl="Price High to low" icon={<BsUpload />} />
            <PackageHeaderChild ttl="Name (A-z)" icon={<BiEditAlt />} />
        </div>
    )
}

const PackageHeaderChild = ({ttl, icon}) => {
    return (
        <div className={styles.child}>
            {icon}
            <p>{ttl}</p>
        </div>
    )
}

export default PackageHeader;



