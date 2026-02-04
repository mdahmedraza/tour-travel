import React from 'react';
import styles from './PackageCard.module.css';
import tourcard1 from '../assets/tourcard1.png';

import { FaStar } from "react-icons/fa";

import { BsCalendarDate } from "react-icons/bs";
import { HiOutlineUserGroup } from "react-icons/hi2";

const PackageCard = () => {
    return(
        <div className={styles.parent}>
            <img src={tourcard1} alt="img" />
            <div className={styles.time_people}>
                <div className={styles.time_people_child}>
                    <BsCalendarDate color='#fff' />
                    <span>12, September 2022</span>
                </div>
                <div className={styles.time_people_child}>
                    <HiOutlineUserGroup color='#fff' />
                    <span>12, September 2022</span>
                </div>
            </div>
            <h3>Switzerland</h3>
            <p>Qui tempore voluptate qui quia commodi rem praesentium alias et.</p>
            <div className={styles.others}>
                <label>1,100 $</label>
                <div className={styles.others_child}>
                    <FaStar color="#DF6951" />
                    <span>5.0</span>
                </div>
            </div>
        </div>
    )
}

export default PackageCard;