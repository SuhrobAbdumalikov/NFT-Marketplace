import PropTypes from "prop-types";
import "../../../styles/componentStyles/Timer.css";
import SecondaryBtn from "../Buttons/SecondaryBtn";
import { useEffect, useState } from "react";

const Timer = ({ hour, type, btnTitle }) => {
  const [seconds, setSeconds] = useState(59);
  const [minutes, setMinutes] = useState(59);
  const [hours, setHours] = useState(hour);

  useEffect(() => {
    let timer = setInterval(() => {
      setSeconds(seconds - 1);

      if (seconds === 0) {
        setMinutes(minutes - 1);
        setSeconds(59);
      } else if (minutes === 0) {
        setHours(hours - 1);
        setMinutes(59);
      } else if (hours === 0) {
        setHours(59);
      }
    }, 1000);

    return () => clearInterval(timer);
  });

  return (
    <div className="TimerBox">
      <div className="timer">
        <p>Auction ends in:</p>
        <div className="time">
          <div className="hour">
            <h2>{hours < 10 ? `0${hours}` : hours}</h2>
            <span>Hours</span>
          </div>
          <h2 className="double">:</h2>
          <div className="minute">
            <h2>{minutes < 10 ? `0${minutes}` : minutes}</h2>
            <span>Minutes</span>
          </div>
          <h2 className="double">:</h2>
          <div className="seconds">
            <h2>{seconds < 10 ? `0${seconds}` : seconds}</h2>
            <span>Seconds</span>
          </div>
        </div>
      </div>
      <div className="timerBtn">
        {type === "btn" ? <SecondaryBtn title={btnTitle} /> : null}
      </div>
    </div>
  );
};

Timer.propTypes = {
  hour: PropTypes.number,
  type: PropTypes.string,
  btnTitle: PropTypes.string,
};

export default Timer;
