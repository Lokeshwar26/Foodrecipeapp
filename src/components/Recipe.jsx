import styles from "./Recipe.module.css";
export default function Recipe({ children }) {
  return <div className={styles.parentcont}>{children}</div>;
}
