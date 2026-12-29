'use client';

import React, { useEffect, useState } from 'react';

// The time where the studio is, so clients abroad know whether anyone is at work
const StudioClock = ({ className = 'heroClock' }) => {
  const [time, setTime] = useState('');

  useEffect(() => {
    const format = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Karachi', hour: '2-digit', minute: '2-digit' });
    const update = () => setTime(format.format(new Date()));
    update();
    const timer = setInterval(update, 10000);
    return () => clearInterval(timer);
  }, []);

  return <p className={className}>Karachi <time>{time}</time></p>;
};

export default StudioClock;
