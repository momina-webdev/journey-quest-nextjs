'use client';
import Image from 'next/image';
import React, { useEffect, useState } from "react";
import axios from "axios";
import styles from "../styles/packages2.module.css";
import Navbar from '../components/nav';
import Sidebar from '../components/sideBar';

export type Package = {
  id: string;
  name: string;
  description: string;
  price: number;
  discountedPrice: number | null;
  duration: string;
  imageUrl: string;
  rating: number;
};

const Packages = () => {
  const [packages, setPackages] = useState<Package[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [editId, setEditId] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    price: "",
    discountedPrice: "",
    duration: "",
    imageUrl: "",
    rating: "",
  });


  const fetchPackages = () => {
    axios.get("https://67719818ee76b92dd4901cec.mockapi.io/booking").then((response) => {
      setPackages(response.data);
      setIsLoading(false);
    });
  };

  const handleDelete = (id: string) => {
    axios.delete(`https://67719818ee76b92dd4901cec.mockapi.io/booking/${id}`).then(() => {
      fetchPackages();
    });
  };

  const handleEdit = (id: string) => {
    const pkg = packages.find((pkg) => pkg.id === id);
    if (pkg) {
      setEditId(id);
      setFormData({
        name: pkg.name || "",
        description: pkg.description || "",
        price: pkg.price?.toString() || "",
        discountedPrice: pkg.discountedPrice?.toString() || "",
        duration: pkg.duration || "",
        imageUrl: pkg.imageUrl || "",
        rating: pkg.rating?.toString() || "",
      });
    }
  };

  const handleEditSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (editId) {
      axios.put(`https://67719818ee76b92dd4901cec.mockapi.io/booking/${editId}`, {
        ...formData,
        price: parseFloat(formData.price),
        discountedPrice: formData.discountedPrice ? parseFloat(formData.discountedPrice) : null,
        rating: parseFloat(formData.rating),
      }).then(() => {
        setEditId(null);
        setFormData({ name: "", description: "", price: "", discountedPrice: "", duration: "", imageUrl: "", rating: "" });
        fetchPackages();
      });
    }
  };

  const handleCreateSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    axios.post("https://67719818ee76b92dd4901cec.mockapi.io/booking", {
      ...formData,
      price: parseFloat(formData.price),
      discountedPrice: formData.discountedPrice ? parseFloat(formData.discountedPrice) : null,
      rating: parseFloat(formData.rating),
    }).then(() => {
      setFormData({ name: "", description: "", price: "", discountedPrice: "", duration: "", imageUrl: "", rating: "" });
      fetchPackages();
    });
  };

  useEffect(() => {
    fetchPackages();
  }, []);

  return (
    <><div>
      <div>
        <Navbar/>
        <Sidebar />
      </div>
    <div className={styles.container}>
      <h2 className={styles.title}>Package Management</h2>

      <form className={styles.createForm} onSubmit={editId ? handleEditSubmit : handleCreateSubmit}>
        <h3 className={styles.subtitle}>{editId ? "Edit Package" : "Create Package"}</h3>
        <input
          type="text"
          value={formData.name || ""}
          placeholder="Name"
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          className={styles.input}
        />
        <input
          type="text"
          value={formData.description || ""}
          placeholder="Description"
          onChange={(e) => setFormData({ ...formData, description: e.target.value })}
          className={styles.input}
        />
        <input
          type="text"
          value={formData.price || ""}
          placeholder="Price"
          onChange={(e) => setFormData({ ...formData, price: e.target.value })}
          className={styles.input}
        />
        <input
          type="text"
          value={formData.discountedPrice || ""}
          placeholder="Discounted Price (optional)"
          onChange={(e) => setFormData({ ...formData, discountedPrice: e.target.value })}
          className={styles.input}
        />
        <input
          type="text"
          value={formData.duration || ""}
          placeholder="Duration"
          onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
          className={styles.input}
        />
        <input
          type="text"
          value={formData.imageUrl || ""}
          placeholder="Image URL"
          onChange={(e) => setFormData({ ...formData, imageUrl: e.target.value })}
          className={styles.input}
        />
        <input
          type="text"
          value={formData.rating || ""}
          placeholder="Rating (optional)"
          onChange={(e) => setFormData({ ...formData, rating: e.target.value })}
          className={styles.input}
        />
        <button type="submit" className={styles.submitButton}>
          {editId ? "Save Changes" : "Add Package"}
        </button>
      </form>

      {isLoading ? (
        <p className={styles.message}>Loading packages...</p>
      ) : packages.length === 0 ? (
        <p className={styles.message}>No packages available. Add a new package to get started!</p>
      ) : (
        <div className={styles.grid}>
          {packages.map((pkg) => (
            <div key={pkg.id} className={styles.card}>
              <div className={styles.imageContainer}>
                <Image
                  src={pkg.imageUrl}
                  alt={pkg.name}
                  width={250}
                  height={250}
                  className={styles.image}
                />
              </div>
              <h3 className={styles.packageName}>{pkg.name}</h3>
              <p className={styles.description}>{pkg.description}</p>
              <p className={styles.info}><strong>Price:</strong> ${pkg.price}</p>
              {pkg.discountedPrice && <p className={styles.info}><strong>Discounted Price:</strong> ${pkg.discountedPrice}</p>}
              <p className={styles.info}><strong>Duration:</strong> {pkg.duration}</p>
              <p className={styles.info}><strong>Rating:</strong> {pkg.rating}/5</p>
              <div className={styles.actions}>
                <button type="button" className={styles.editButton} onClick={() => handleEdit(pkg.id)}>
                  Edit
                </button>
                <button type="button" className={styles.deleteButton} onClick={() => handleDelete(pkg.id)}>
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
    </div>
    </>
  );
};

export default Packages;

