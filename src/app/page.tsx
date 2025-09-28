"use client";
import { useRouter } from "next/navigation";
import Deal from "./components/deal";
import Hero from "./components/hero";
import Task from "./components/task";
import Footer from "./components/footer";
import "./page.module.css";

export default function Home() {
  const router = useRouter(); // Initialize the router here

  return (
    <div>
      <Hero />
      <Task />
      <Deal />
      <Footer />
    </div>
  );
}
