import styles from "./MappaMessage.module.css";

export default function MappaMessage({ message }) {
  return (
    <p className={styles.mappaMessage}>
      <span role="img">✈️</span> {message}
    </p>
  );
}
