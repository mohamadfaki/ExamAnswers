import React from "react";
import styles from "./ProductPopUp.module.scss";

const ProductPopUp = ({ data, close }) => {
  return (
    <div className={styles.wrapper} onClick={() => close(false)}>
      <div className={styles.Container}>
        <div className={styles.ImageContainer}>
          <img src={data?.image} alt="" />
        </div>
        <p className={styles.Title}>{data?.title}</p>
        <p className={styles.Category}>{data?.category}</p>
        <div className={styles.Rating}>
          <p> </p>
          <p> </p>
          <p>{`Rate:${data?.rating?.rate} according to ${data?.rating?.count} Reviews`}</p>
        </div>
        <p className={styles.Price}>${data?.price}</p>
      </div>
    </div>
  );
};

export default ProductPopUp;
