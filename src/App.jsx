import React, { useState, useEffect, useRef } from 'react';
import './App.css'

export default function App() {
  const [timer, setTimer] = useState(5);
  const otpTimer = useRef(null);
  const otpDisplay = useRef(null);
  let countdown;
  useEffect(()=> {})
  const handleClick = (event) => {
    countdown = 5;
    otpDisplay.current.textContent = Math.round(Math.random() * 999999 + 100000)
    setTimer(()=> {
      otpTimer.current.textContent = `Expires in: ${countdown} seconds`;
      event.target.disabled = true;
      event.target.style.cursor = 'not-allowed';
      const interval = setInterval(()=> {
        if(countdown > 1) {
          countdown--;
          otpTimer.current.textContent = `Expires in: ${countdown} seconds`
        } else {
          otpTimer.current.textContent = 'OTP expired. Click the button to generate a new OTP.';
          clearInterval(interval);
          event.target.disabled = false;
      event.target.style.cursor = 'pointer';
        }
      }, 1000);
    })
    
  }
  return (
    <div className='container'>
      <h1 id="otp-title">OTP Generator</h1>
      <h2 ref={otpDisplay} id='otp-display'>Click 'Generate OTP' to get a code</h2>
      <p ref={otpTimer} id='otp-timer' style={{
        color: "#8F8F9E"
      }} aria-live="polite"></p>
      <button id='generate-otp-button' onClick={handleClick}>Generate OTP</button>
    </div>
  )
}

