import React from 'react';
import styles from './PackageForm.module.css';

import { CiSearch } from "react-icons/ci";
import { CiLocationOn } from "react-icons/ci";
import { BsCalendarDate } from "react-icons/bs";

import Button from '../components/button/Button';

const PackageForm = () => {
    return (
        <div className={styles.parent}>
            <h3>Plan Your Trip</h3>
            <p>Ex optio sequi et quos praesentium in nostrum labore nam rerum iusto aut magni nesciunt? Quo quidem neque iste expedita est dolo.</p>
            <DateInput
                icon={<CiSearch size={20} color="#00000033" />}
                placeholder="Search Tour"
            />
            <DateInput
                icon={<CiLocationOn size={20} color="#00000033" />}
                placeholder="Where To?"
            />
            <DateInput
                icon={<BsCalendarDate size={20} color="#00000033" />}
                placeholder="Date"
            />
            <h4>Filter by price</h4>
            <span>Price: $12 - $3600</span>
            <div style={{display: "flex", justifyContent: "center"}}>
              <Button name="Book Now" />
            </div>
            
        </div>
    )
}

const DateInput = ({icon, placeholder}) => {
  return (
    <div className={styles.container}>
      {/* <FiCalendar className={styles.icon} /> */}
      {icon}
      <input
        type="text"
        placeholder={placeholder}
        className={styles.input}
      />
    </div>
  );
};


export default PackageForm;





