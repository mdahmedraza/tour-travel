import styles from "./Banner.module.css";

const Banner = ({ image, children }) => {
  return (
    <section
      className={styles.banner}
      style={{ backgroundImage: `url(${image})` }}
    >
      <div className={styles.overlay}></div>

      <div className={styles.content}>
        {children}
      </div>
    </section>
  );
};

export default Banner;
