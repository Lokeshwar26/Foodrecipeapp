import styles from "./Nav.module.css";
export default function Nav() {
  return (
    <div className={styles.nav}>
      <h1 className={styles.navtitle}>FoodReceps🍴</h1>
      <h4 className={styles.navsubtitle}>
        Find the best recipes for you with love❤️
      </h4>
      <h6 className={styles.navfooter}>All over the world...🌍</h6>
    </div>
  );
}
