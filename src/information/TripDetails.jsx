import React from "react";
import styles from "./TripDetails.module.css";
import { IoCheckmarkCircleOutline, IoCloseCircleOutline } from "react-icons/io5";

const TripDetails = () => {
  return (
    <div className={styles.container}>
      <DetailRow label="Destination" value="Zurich, Switzerland" />
      <DetailRow label="Departure" value="Main Square, New City" />
      <DetailRow label="Departure Time" value="Approximately 08 : 10 AM" />
      <DetailRow label="Return Time" value="Approximately 07 : 20 PM" />
      <DetailRow label="Dress Code" value="Casual, comfortable and light" />

      <div className={styles.row}>
        <div className={styles.label}>Not Included</div>
        <div className={styles.list}>
          <span><IoCloseCircleOutline /> Gallery Ticket</span>
          <span><IoCloseCircleOutline /> Lunch</span>
        </div>
      </div>

      <div className={styles.row}>
        <div className={styles.label}>Included</div>
        <div className={styles.list}>
          <span><IoCheckmarkCircleOutline /> 5 star Accomodations</span>
          <span><IoCheckmarkCircleOutline /> Airport Transfer</span>
          {/* <span><IoCheckmarkCircleOutline /> Breakfast</span>
          <span><IoCheckmarkCircleOutline /> Personal Guide</span> */}
        </div>
      </div>
    </div>
  );
};

const DetailRow = ({ label, value }) => {
  return (
    <div className={styles.row}>
      <div className={styles.label}>{label}</div>
      <div className={styles.value}>: {value}</div>
    </div>
  );
};

export default TripDetails;
