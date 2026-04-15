import { useState, useEffect } from "react";
import styles from "./Chronexa.module.css";

const Chronexa = () => {
  const format = (val) => String(val).padStart(2, "0");

  const [time, setTime] = useState(0);
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    let intervalId = null;

    if (isRunning) {
      intervalId = setInterval(() => {
        setTime((prev) => prev + 1);
      }, 1000);
    }

    return () => clearInterval(intervalId);
  }, [isRunning]);

const createRipple = (e) => {
  const button = e.currentTarget;

  const rect = button.getBoundingClientRect();

  const circle = document.createElement("span");
  const diameter = Math.max(button.clientWidth, button.clientHeight);
  const radius = diameter / 2;

  circle.style.width = circle.style.height = `${diameter}px`;


  circle.style.left = `${e.clientX - rect.left - radius}px`;
  circle.style.top = `${e.clientY - rect.top - radius}px`;

  circle.classList.add(styles.ripple);

  button.appendChild(circle);

  setTimeout(() => circle.remove(), 600);
};

  return (
    <div className={styles.chronexa}>
      <div className={styles.card}>
        <h1>Chronexa</h1>
        <p>Time, under your control.</p>

        <div className={styles.counter}>
          {format(Math.floor(time / 3600))} :
          {format(Math.floor((time % 3600) / 60))} :
          {format(time % 60)}
        </div>

        <div className={styles.buttons}>
          {!isRunning ? (
            <button
              onClick={(e) => {
                createRipple(e);
                setIsRunning(true);
              }}
            >
              {time === 0 ? "Start" : "Resume"}
            </button>
          ) : (
            <button
              onClick={(e) => {
                createRipple(e);
                setIsRunning(false);
              }}
            >
              Pause
            </button>
          )}

          <button
            onClick={(e) => {
              createRipple(e);
              setIsRunning(false);
              setTime(0);
            }}
          >
            Reset
          </button>
        </div>
      </div>
    </div>
  );
};

export default Chronexa;