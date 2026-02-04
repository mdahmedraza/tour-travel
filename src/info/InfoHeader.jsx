import React from 'react';
import styles from './InfoHeader.module.css';

import { HiOutlineInformationCircle } from "react-icons/hi2";
import { CiCalendar, CiLocationOn } from "react-icons/ci";
import { RiGalleryLine } from "react-icons/ri";

const InfoHeader = () => {
    return (
        <div className={styles.parent}>
            <InfoHeaderChild ttl="Information" icon={<HiOutlineInformationCircle />} />
            <InfoHeaderChild ttl="Tour Plan" icon={<CiCalendar />} />
            <InfoHeaderChild ttl="Location" icon={<CiLocationOn />} />
            <InfoHeaderChild ttl="Gallery" icon={<RiGalleryLine />} />
        </div>
    )
}

const InfoHeaderChild = ({ttl, icon}) => {
    return (
        <div className={styles.child}>
            {icon}
            <p>{ttl}</p>
        </div>
    )
}

export default InfoHeader;

