import React, { useState } from "react";
import styles from "./ProductCard.module.scss";
import ProductPopUp from "../ProductPopUp/ProductPopUp";

const ProductCard = ({ data, setShowPopUp, setSelectedItem }) => {
  return (
    <div
      className={styles.Container}
      onClick={() => {
        console.log("clicked");
        setShowPopUp(true);
        setSelectedItem(data);
      }}
    >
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
  );
};

export default ProductCard;
