import React from 'react';
import styles from './card.module.css';

const Card = ({ img, title, text, link }) => {
  return (
    <div className={styles.card}>
      <img src={img} alt={title} className={styles.image} title={title} loading='eager'/>
      <div className={styles.cardContent}>
        <h3 className='p-0 m-0'>{title}</h3>
        <p className='lead p-0 m-0'>{text}</p>
      </div>
    </div>
  );
};

export default Card;
