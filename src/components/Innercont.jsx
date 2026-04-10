import styles from "./Innercont.module.css";
export default function Innercont({ children }) {
  return <div className={styles.innercont}>{children}</div>;
}
