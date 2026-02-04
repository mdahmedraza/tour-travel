import React from "react";
import styles from "./ImageGrid.module.css";

const images = [
  "https://picsum.photos/500/300?1",
  "https://picsum.photos/500/300?2",
  "https://picsum.photos/500/300?3",
  "https://picsum.photos/500/300?4",
  "https://picsum.photos/500/300?5",
  "https://picsum.photos/500/300?6",
];

const ImageGrid = () => {
  return (
    <div className={styles.grid}>
      {images.map((img, index) => (
        <div key={index} className={styles.box}>
          <img src={img} alt={`img-${index}`} />
        </div>
      ))}
    </div>
  );
};

export default ImageGrid;
