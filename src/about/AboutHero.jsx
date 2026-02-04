import Banner from '../components/banner/Banner';
import homebanner from "../assets/homebanner.png";

import styles from './AboutHero.module.css';

const AboutHero = () => {
  return (
    <>
      <Banner image={homebanner}>
        <div className={styles.parent}>
            <p>READ</p>
            <h1>About Us</h1>
        </div>
      </Banner>
    </>
  );
};

export default AboutHero;
