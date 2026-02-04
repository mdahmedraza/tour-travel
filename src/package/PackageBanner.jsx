import Banner from '../components/banner/Banner';
import homebanner from "../assets/homebanner.png";

import styles from './PackageBanner.module.css';

const PackageBanner = () => {
  return (
    <>
      <Banner image={homebanner}>
        <div className={styles.parent}>
            <p>SEARCH TOUR</p>
            <h1>Travel With Us</h1>
        </div>
      </Banner>
    </>
  );
};

export default PackageBanner;
