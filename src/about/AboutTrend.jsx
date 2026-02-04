import React from 'react';
import styles from './AboutTrend.module.css';
import placecard from '../assets/placecard.png';
import CircularProgress from '../components/circular-progress/CircularProgress';

const AboutTrend = () => {
    return(
        <div className={styles.parent}>
            <div className={styles.left}>
                <img src={placecard} alt="image" />
            </div>
            <div className={styles.right}>
                <span>TREND</span>
                <h3>Our Popular Tour Plans</h3>
                <p>Et labore harum non nobis ipsum eum molestias mollitia et corporis praesentium a laudantium. Et labore harum non nobis ipsum eum molestias mollitia et corporis praesentium a laudantium.</p>
                <div className={styles.progress_bar}>
                <CircularProgress
                    title = "VACATIONS"
                    percentage = {78}
                    size = {120}
                    strokeWidth={12}
                    trackColor = "#EDEDED"
                    progressColor="#4F6DFF"
                    gradientEndColor="#1EC8FF"
                />
                <CircularProgress
                    title = "VACATIONS"
                    percentage = {78}
                    size = {120}
                    strokeWidth={12}
                    trackColor = "#EDEDED"
                    progressColor="#4F6DFF"
                    gradientEndColor="#1EC8FF"
                />
                <CircularProgress
                    title = "VACATIONS"
                    percentage = {78}
                    size = {120}
                    strokeWidth={12}
                    trackColor = "#EDEDED"
                    progressColor="#4F6DFF"
                    gradientEndColor="#1EC8FF"
                />
                </div>
            </div>
        </div>
    )
}

export default AboutTrend;