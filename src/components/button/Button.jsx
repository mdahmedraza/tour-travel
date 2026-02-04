import styles from "./Button.module.css";

const Button = ({ name, link = "#", target, style }) => {
  return (
    <a href={link} target={target} className={styles.btn} style={style}>
      {name}
    </a>
  );
};

export default Button;
