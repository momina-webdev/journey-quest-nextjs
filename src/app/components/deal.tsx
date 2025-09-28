'use client';
import React, { useEffect, useState } from "react";
import axios from "axios";
import Image from "next/image";
import styles from "../styles/deal.module.css";

export type Deal = {
  id: string;
  name: string;
  description: string;
  price: number;
  discountedPrice: number | null;
  duration: string;
  imageUrl: string;
  rating: number;
};

const Deal = () => {
  const [deals, setDeals] = useState<Deal[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    axios.get("https://67719818ee76b92dd4901cec.mockapi.io/booking")
      .then((response) => {
        setDeals(response.data);
        setIsLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching deals:", error);
        setIsLoading(false);
      });
  }, []);

  return (
    <div className={styles.container}>
      <h2 className={styles.heading}>
        Exclusive <span className={styles.highlight}>deals & discounts</span>
      </h2>
      <p className={styles.subheading}>
        Discover our fantastic early booking discounts & start planning your journey.
      </p>

      {isLoading ? (
        <p className={styles.message}>Loading deals...</p>
      ) : deals.length === 0 ? (
        <p className={styles.message}>No deals available at the moment.</p>
      ) : (
        <div className={styles.cards}>
          {deals.map((deal) => (
            <div className={styles.card} key={deal.id}>
              <div className={styles.imageContainer}>
                {deal.imageUrl ? (
                  <Image
                    src={deal.imageUrl}
                    alt={deal.name || "Deal Image"}
                    width={300}
                    height={200}
                    className={styles.image}
                  />
                ) : null}
              </div>
              <div className={styles.cardContent}>
                <h3 className={styles.title}>{deal.name}</h3>
                <p className={styles.location}>{deal.description}</p>
                <div className={styles.footer}>
                  <span className={styles.rating}>⭐ {deal.rating}</span>
                  <span className={styles.price}>
                    {deal.discountedPrice ? (
                      <>
                        <span className={styles.oldPrice}>${deal.price}</span> ${deal.discountedPrice}
                      </>
                    ) : (
                      `$${deal.price}`
                    )}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Deal;

