import React, { useEffect, useMemo, useState } from 'react';

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

const pad = (n: number) => String(n).padStart(2, '0');

const Countdown: React.FC = () => {
  const target = useMemo(() => {
    const now = new Date();
    const targetDate = new Date(now.getTime() + 18 * 24 * 60 * 60 * 1000);
    return targetDate.getTime();
  }, []);

  const calculate = (): TimeLeft => {
    const now = Date.now();
    let diff = Math.max(target - now, 0);

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    diff -= days * (1000 * 60 * 60 * 24);
    const hours = Math.floor(diff / (1000 * 60 * 60));
    diff -= hours * (1000 * 60 * 60);
    const minutes = Math.floor(diff / (1000 * 60));
    diff -= minutes * (1000 * 60);
    const seconds = Math.floor(diff / 1000);

    return { days, hours, minutes, seconds };
  };

  const [timeLeft, setTimeLeft] = useState<TimeLeft>(calculate());

  useEffect(() => {
    const interval = setInterval(() => {
      setTimeLeft(calculate());
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="countdown" aria-live="polite">
      <div className="time-segment">
        <div className="time-value">{pad(timeLeft.days)}</div>
        <div className="time-label">dias</div>
      </div>
      <div className="separator">:</div>
      <div className="time-segment">
        <div className="time-value">{pad(timeLeft.hours)}</div>
        <div className="time-label">horas</div>
      </div>
      <div className="separator">:</div>
      <div className="time-segment">
        <div className="time-value">{pad(timeLeft.minutes)}</div>
        <div className="time-label">min</div>
      </div>
      <div className="separator">:</div>
      <div className="time-segment">
        <div className="time-value">{pad(timeLeft.seconds)}</div>
        <div className="time-label">seg</div>
      </div>
    </div>
  );
};

export default Countdown;
