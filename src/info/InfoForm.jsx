import React from 'react';
import styles from './InfoForm.module.css';

import { MdPersonOutline } from "react-icons/md";
import { MdOutlineEmail } from "react-icons/md";
import { FiPhone } from "react-icons/fi";
import { MdCalendarMonth } from "react-icons/md";
import { BsTags } from "react-icons/bs";
import { AiOutlineMessage } from "react-icons/ai";

import Button from '../components/button/Button';

const InfoForm = () => {
    return (
        <div className={styles.parent}>
            <h3>Plan Your Trip</h3>
            <p>Ex optio sequi et quos praesentium in nostrum labore nam rerum iusto aut magni nesciunt? Quo quidem neque iste expedita est dolo.</p>
            <DateInput
                icon={<MdPersonOutline size={20} color="#00000033" />}
                placeholder="Name"
            />
            <DateInput
                icon={<MdOutlineEmail size={20} color="#00000033" />}
                placeholder="Email"
            />
            <DateInput
                icon={<MdOutlineEmail size={20} color="#00000033" />}
                placeholder="Confirm Email"
            />
            <DateInput
                icon={<FiPhone size={20} color="#00000033" />}
                placeholder="Phone"
            />
            <DateInput
                icon={<MdCalendarMonth size={20} color="#00000033" />}
                placeholder="dd-mm-yy"
            />
            <DateInput
                icon={<BsTags size={20} color="#00000033" />}
                placeholder="Number of ticket"
            />
            <DateInput
                icon={<AiOutlineMessage size={20} color="#00000033" />}
                placeholder="Message"
            />
            <Button style={{marginTop: "20px"}} name="Check Availability" />
            <Button style={{marginTop: "20px"}} name="Book Now" />
            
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


export default InfoForm;



