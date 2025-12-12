import React from "react";
import styles from "./Hero.module.css";

function Hero() {
  return (
    <section className={styles.hero} id="home">
      <div className={styles.heroBanner}>
        <h1>Explore the world</h1>
        <p>Travel the world with our curated tours and experiences.</p>
        <a href="#tours" className={`btn ${styles.heroBtn}`}>Read more</a>
      </div>
    </section>
  );
}

export default Hero;
