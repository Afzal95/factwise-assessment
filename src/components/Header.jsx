import React, { useState, useRef, useEffect } from "react";
import { FiMenu, FiX } from "react-icons/fi";
import styles from "./Header.module.css";

export default function Header() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const sidebarRef = useRef(null);

  // Close sidebar when clickedd outsideside
  useEffect(() => {
    function handleClickOutside(event) {
      if (sidebarRef.current && !sidebarRef.current.contains(event.target)) {
        setSidebarOpen(false);
      }
    }
    if (sidebarOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    } else {
      document.removeEventListener("mousedown", handleClickOutside);
    }
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [sidebarOpen]);

  return (
    <>
      <header className={styles.header}>
        <div className={styles.logo}><img width="50px" height="50px" src="https://factwise.io/images/FWLogos/favicon.ico" alt="logo" /> <span style={{fontSize:"40px"}}>FactWise</span></div>
        <button
          className={styles.hamburger}
          onClick={() => setSidebarOpen((prev) => !prev)}
        >
          {sidebarOpen ? <FiX size={22} /> : <FiMenu size={22} />}
        </button>
      </header>

      {sidebarOpen && (
        <div ref={sidebarRef} className={styles.sidebar}>
          <nav>
            <a href="/">Home</a>
            <a href="/">Product</a>
            <a href="/">Careers</a>
            <a href="/">About</a>
            <a href="/">Blog</a>
            <a href="/">Documentation</a>
          </nav>
        </div>
      )}
    </>
  );
}
