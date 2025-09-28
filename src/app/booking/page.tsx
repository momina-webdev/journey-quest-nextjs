'use client'
import { useState } from "react";
import styles from "../styles/booking.module.css";
import Navbar from '../components/nav';
import Footer from "../components/footer";
import axios from "axios";

type FormData = {
  name: string;
  phone: string;
  location: string;
  people: string;
  days: string;
}

const BookingForm = () => {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    phone: "",
    location: "",
    people: "",
    days: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
 
    
    axios.post('https://67719818ee76b92dd4901cec.mockapi.io/booking', formData)
      .then(() => {
        setFormData({
          name: "",
          phone: "",
          location: "",
          people: "",
          days: "",
        });
        console.log('Data sent successfully');
      }).catch((error) => {
        console.log('Error sending data' + error);
      })
  };

  return (
    <div className={styles.page}>
      <div className={styles.nav}>
        <Navbar />
      </div>
      <div className={styles.container}>
        <h2 className={styles.title}>Please Book Your Trip</h2>
        <form className={styles.form} onSubmit={handleSubmit}>
          <div className={styles.formGroup}>
            <label className={styles.label} htmlFor="name">* Name</label>
            <input className={styles.input}
              type="text"
              id="name"
              name="name"
              placeholder="Enter your name"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>
          <div className={styles.formGroup}>
            <label className={styles.label} htmlFor="location">* Destination</label>
            <input className={styles.input}
              type="text"
              id="location"
              name="location"
              placeholder="Enter destination"
              value={formData.location}
              onChange={handleChange}
              required
            />
          </div>
          <div className={styles.formGroup}>
            <label className={styles.label} htmlFor="people">* Number of People</label>
            <input className={styles.input}
              type="number"
              id="people"
              name="people"
              min="1"
              placeholder="Enter number of people"
              value={formData.people}
              onChange={handleChange}
              required
            />
          </div>
          <div className={styles.formGroup}>
            <label className={styles.label} htmlFor="days">* Number of Days</label>
            <input className={styles.input}
              type="number"
              id="days"
              name="days"
              min="1"
              placeholder="Enter number of days"
              value={formData.days}
              onChange={handleChange}
              required
            />
          </div>
          <div className={styles.formGroup}>
            <label className={styles.label} htmlFor="phone">* Phone Number</label>
            <input className={styles.input}
              type="tel"
              id="phone"
              name="phone"
              placeholder="Enter your phone number"
              value={formData.phone}
              onChange={handleChange}
              required
            />
          </div>
          <button type="submit" className={styles.submitButton}>
            Book Now
          </button>
        </form>
      </div>
      <Footer />
    </div>
  );
};

export default BookingForm;

