import styles from "./Button.module.css";

export default function Button({ children, onClick, category = "normal" }) {
  return (
    <button
      onClick={onClick}
      className={`${styles.btn} ${category === "back" ? styles.back : category === "mapPosition" ? styles.mapPosition : styles.primary}`}
    >
      {children}
    </button>
  );
}
