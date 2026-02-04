import { useEffect, useState } from "react";
import styles from "./Header.module.css";
import logo from '../../assets/travellogo.png';

import Button from '../button/Button';

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("Home");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 60);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className={`${styles.header} ${scrolled ? styles.scrolled : ""}`}>
      <div className={styles.container}>
        <img src={logo} alt="logo" style={{width: "120px", height: "auto"}} />

        <nav className={styles.nav}>
          {["Home", "About"].map(item => (
            <span
              key={item}
              className={`${styles.navItem} ${
                active === item ? styles.active : ""
              }`}
              onClick={() => setActive(item)}
            >
              {item}
            </span>
          ))}

          <div className={styles.dropdown}>
            <span className={styles.navItem}>
              Services <span className={styles.arrow}>▾</span>
            </span>

            <div className={styles.dropdownMenu}>
              <span>Honeymoon Packages</span>
              <span>Tours Packages</span>
              <span>Musical Events</span>
              <span>Build Package</span>
            </div>
          </div>

          <span
            className={`${styles.navItem} ${
              active === "Upcoming" ? styles.active : ""
            }`}
            onClick={() => setActive("Upcoming")}
          >
            Upcoming Packages
          </span>
        </nav>

        <Button
            name="Get in Touch"
            link="https://example.com"
            target="_blank"
        />

      </div>
    </header>
  );
};

export default Header;
