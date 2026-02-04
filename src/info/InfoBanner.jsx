import Banner from '../components/banner/Banner';
import homebanner from "../assets/homebanner.png";

import styles from './InfoBanner.module.css';

const InfoBanner = () => {
  return (
    <>
      <Banner image={homebanner}>
        <div className={styles.parent}>
            <p>EXPLORE</p>
            <h1>Landscapes</h1>
        </div>
      </Banner>
    </>
  );
};

export default InfoBanner;
