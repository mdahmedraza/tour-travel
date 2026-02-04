import styles from "./CircularProgress.module.css";

const CircularProgress = ({
title, percentage, size, strokeWidth, trackColor, progressColor, gradientEndColor
}) => {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (percentage / 100) * circumference;

  return (
    <div className={styles.wrapper}>
      <div
        className={styles.circleWrapper}
        style={{
          width: size,
          height: size,
        }}
      >
        <svg width={size} height={size} className={styles.svg}>
          <defs>
            <linearGradient id="progressGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor={progressColor} />
              <stop offset="100%" stopColor={gradientEndColor} />
            </linearGradient>
          </defs>

          {/* Background circle */}
          <circle
            stroke={trackColor}
            strokeWidth={strokeWidth}
            fill="transparent"
            r={radius}
            cx={size / 2}
            cy={size / 2}
          />

          {/* Progress circle */}
          <circle
            className={styles.progress}
            stroke="url(#progressGradient)"
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            fill="transparent"
            r={radius}
            cx={size / 2}
            cy={size / 2}
            strokeDasharray={circumference}
            strokeDashoffset={offset}
          />
        </svg>

        {/* Percentage text */}
        <div className={styles.centerText}>{percentage}%</div>
      </div>

      <div className={styles.title}>{title}</div>
    </div>
  );
};

export default CircularProgress;
