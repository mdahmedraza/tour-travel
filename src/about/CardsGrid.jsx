import React from "react";
import styles from "./CardsGrid.module.css";
import tour from '../assets/tourplace1.png'
import card from '../assets/card1.png';

const cards = [
{ id: 1, title: "Barcelona", price: "$840", img: tour },
{ id: 2, title: "Switzerland", price: "$840", img: card, tall: true },
{ id: 3, title: "Rio de Janeiro", price: "$840", img: tour },
{ id: 4, title: "Barcelona", price: "$840", img: tour },
{ id: 5, title: "Tomorrow Land", price: "$840", img: tour },
{ id: 6, title: "Los Angeles", price: "$840", img: tour },
{ id: 7, title: "India", price: "$840", img: tour },
{ id: 8, title: "Barcelona", price: "$840", img: tour },
{ id: 9, title: "Maldives", price: "$840", img: tour },
{ id: 10, title: "Pakistan", price: "$840", img: tour },
{ id: 11, title: "Pakistan", price: "$840", img: tour },
];


const CardsGrid = () => {
return (
<div className={styles.grid}>
{cards.map((card) => (
<div
key={card.id}
className={`${styles.card} ${card.tall ? styles.tall : ""}`}
>
<img src={card.img} alt={card.title} />
<div className={styles.overlay}>
<span>{card.title}</span>
<span>{card.price}</span>
</div>
</div>
))}
</div>
);
};


export default CardsGrid;