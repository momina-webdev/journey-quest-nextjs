"use client";

import { useState, useEffect } from "react";
import axios from "axios";
import styles from "../styles/bookingData.module.css";

type BookingData = {
  id: string;
  name: string;
  phone: string;
  location: string;
  people: string;
  days: string;
};

const BookingData = () => {
  const [bookings, setBookings] = useState<BookingData[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Fetch booking data from API
    axios
      .get("https://67719818ee76b92dd4901cec.mockapi.io/booking")
      .then((response) => {
        setBookings(response.data);
        setIsLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching booking data:", error);
        setIsLoading(false);
      });
  }, []);

  const handleDelete = (id: string) => {
    // Delete booking by ID
    axios
      .delete(`https://67719818ee76b92dd4901cec.mockapi.io/booking/${id}`)
      .then(() => {
        setBookings(bookings.filter((booking) => booking.id !== id));
      })
      .catch((error) => {
        console.error("Error deleting booking data:", error);
      });
  };

  return (
    <div className={styles.main}>
      <div className={styles.title}>
        <h1>Booking Details</h1>
      </div>
      <div className={styles.container}>
        {isLoading ? (
          <p>Loading bookings...</p>
        ) : bookings.length === 0 ? (
          <p>No bookings available.</p>
        ) : (
          <div className={styles.tablecontainer}>
            <table className={styles.table}>
              <thead className={styles.tablehead}>
                <tr className={styles.tablerow}>
                  <th className={styles.tableheader}>Name</th>
                  <th className={styles.tableheader}>Phone</th>
                  <th className={styles.tableheader}>Location</th>
                  <th className={styles.tableheader}>People</th>
                  <th className={styles.tableheader}>Days</th>
                  <th className={styles.tableheader}>Actions</th>
                </tr>
              </thead>
              <tbody className={styles.tablebody}>
                {bookings.map((booking) => (
                  <tr className={styles.tablerow} key={booking.id}>
                    <td className={styles.tablecell}>{booking.name}</td>
                    <td className={styles.tablecell}>{booking.phone}</td>
                    <td className={styles.tablecell}>{booking.location}</td>
                    <td className={styles.tablecell}>{booking.people}</td>
                    <td className={styles.tablecell}>{booking.days}</td>
                    <td className={styles.tablecell}>
                      <button
                        className={styles.deleteButton}
                        onClick={() => handleDelete(booking.id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default BookingData;
