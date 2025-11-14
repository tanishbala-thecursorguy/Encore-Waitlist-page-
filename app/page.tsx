'use client';

import { DottedSurface } from "@/components/ui/dotted-surface";
import { useState, useEffect, useRef } from "react";

export default function Home() {
  const [days, setDays] = useState(15);
  const [hours, setHours] = useState(24);
  const [minutes, setMinutes] = useState(60);
  const [seconds, setSeconds] = useState(60);
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState<{ text: string; type: 'success' | 'error' } | null>(null);
  const totalSecondsRef = useRef((15 * 24 * 60 * 60) + (24 * 60 * 60) + (60 * 60) + 60);

  const updateDisplay = () => {
    const total = totalSecondsRef.current;
    if (total <= 0) {
      setDays(0);
      setHours(0);
      setMinutes(0);
      setSeconds(0);
      return;
    }
    
    const d = Math.floor(total / (24 * 60 * 60));
    const remainingAfterDays = total % (24 * 60 * 60);
    const h = Math.floor(remainingAfterDays / (60 * 60));
    const remainingAfterHours = remainingAfterDays % (60 * 60);
    const m = Math.floor(remainingAfterHours / 60);
    const s = remainingAfterHours % 60;
    
    setDays(d);
    setHours(h);
    setMinutes(m);
    setSeconds(s);
  };


  // Initialize countdown from localStorage
  useEffect(() => {
    const savedTime = localStorage.getItem('encore_countdown');
    const savedTotalSeconds = localStorage.getItem('encore_total_seconds');
    
    if (savedTime && savedTotalSeconds) {
      const savedTimestamp = parseInt(savedTime);
      const savedSeconds = parseInt(savedTotalSeconds);
      const now = Math.floor(Date.now() / 1000);
      const elapsed = now - savedTimestamp;
      totalSecondsRef.current = Math.max(0, savedSeconds - elapsed);
    } else {
      totalSecondsRef.current = (15 * 24 * 60 * 60) + (24 * 60 * 60) + (60 * 60) + 60;
      localStorage.setItem('encore_countdown', Math.floor(Date.now() / 1000).toString());
      localStorage.setItem('encore_total_seconds', totalSecondsRef.current.toString());
    }
    
    updateDisplay();
  }, []);


  // Countdown timer - updates every second
  useEffect(() => {
    const interval = setInterval(() => {
      if (totalSecondsRef.current > 0) {
        totalSecondsRef.current--;
        updateDisplay();
        localStorage.setItem('encore_countdown', Math.floor(Date.now() / 1000).toString());
        localStorage.setItem('encore_total_seconds', totalSecondsRef.current.toString());
      }
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!email || !isValidEmail(email)) {
      setMessage({ text: 'Bitte gib eine gültige E-Mail-Adresse ein.', type: 'error' });
      return;
    }

    try {
      // TODO: Replace with your actual backend endpoint
      // await fetch('/api/waitlist', {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify({ email }),
      // });

      // Store in localStorage as backup
      const existingEmails = JSON.parse(localStorage.getItem('encore_waitlist_emails') || '[]');
      existingEmails.push({ email, timestamp: Date.now() });
      localStorage.setItem('encore_waitlist_emails', JSON.stringify(existingEmails));

      // Subtract 1 minute (60 seconds) from countdown
      totalSecondsRef.current = Math.max(0, totalSecondsRef.current - 60);
      updateDisplay();
      localStorage.setItem('encore_countdown', Math.floor(Date.now() / 1000).toString());
      localStorage.setItem('encore_total_seconds', totalSecondsRef.current.toString());

      setMessage({ text: 'Erfolgreich angemeldet! Der Countdown wurde um 1 Minute reduziert.', type: 'success' });
      setEmail("");
      
      // Clear message after 3 seconds
      setTimeout(() => setMessage(null), 3000);
    } catch (error) {
      console.error('Error submitting email:', error);
      setMessage({ text: 'Fehler beim Anmelden. Bitte versuche es erneut.', type: 'error' });
      setTimeout(() => setMessage(null), 3000);
    }
  };

  const isValidEmail = (email: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  return (
    <main className="min-h-screen bg-black text-white relative overflow-hidden">
      <DottedSurface />
      
      <div className="relative z-10 w-full min-h-screen">
        {/* Encore Title - y = 0 */}
        <div className="absolute left-1/2 transform -translate-x-1/2" style={{ top: '0px' }}>
          <h1 className="text-6xl md:text-7xl font-bold tracking-tight text-white whitespace-nowrap" style={{ fontFamily: 'var(--font-adlam-display)' }}>
            Encore
          </h1>
        </div>

        {/* Email Input Section - y = 239 */}
        <div className="absolute left-1/2 transform -translate-x-1/2" style={{ top: '239px' }}>
          <form onSubmit={handleSubmit} className="relative flex items-center bg-[#1A1A1A] rounded-full focus-within:outline focus-within:outline-2 focus-within:outline-[#01302e] focus-within:outline-offset-2" style={{ width: '437px', height: '38px' }}>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your Email"
              className="flex-1 bg-transparent border-none px-6 text-white placeholder:text-gray-500 rounded-full outline-none text-base h-full"
              required
            />
            <button
              type="submit"
              className="bg-transparent rounded-full w-10 h-10 flex items-center justify-center transition-all duration-300 hover:scale-105 active:scale-95 flex-shrink-0 group mr-1"
              aria-label="Submit"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-white group-hover:text-white group-hover:drop-shadow-[0_0_12px_rgba(255,255,255,1)] group-hover:drop-shadow-[0_0_24px_rgba(255,255,255,0.6)] transition-all duration-300">
                <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
          </form>
        </div>

        {/* Subtitle - y = 303 */}
        <p className="absolute left-1/2 transform -translate-x-1/2 text-xl md:text-2xl text-white font-normal whitespace-nowrap" style={{ top: '303px' }}>
          Where Music is – Encore is
        </p>

        {/* Countdown Timer - y = 429 */}
        <div className="absolute left-1/2 transform -translate-x-1/2 flex flex-col items-center gap-6" style={{ top: '429px' }}>
          <div className="flex items-center justify-center gap-6 md:gap-8 text-7xl md:text-8xl lg:text-9xl font-bold text-white" style={{ fontFamily: 'var(--font-adlam-display)' }}>
            {/* Days */}
            <span className="text-center tracking-wider inline-flex items-baseline">
              <span>{days}</span>
              <span className="ml-1 text-4xl md:text-5xl lg:text-6xl font-bold">d</span>
            </span>
            <span className="text-7xl md:text-8xl lg:text-9xl font-bold mx-2">:</span>
            {/* Hours */}
            <span className="text-center tracking-wider inline-flex items-baseline">
              <span>{String(hours).padStart(2, '0')}</span>
              <span className="ml-1 text-4xl md:text-5xl lg:text-6xl font-bold">hr</span>
            </span>
            <span className="text-7xl md:text-8xl lg:text-9xl font-bold mx-2">:</span>
            {/* Minutes */}
            <span className="text-center tracking-wider inline-flex items-baseline">
              <span>{String(minutes).padStart(2, '0')}</span>
              <span className="ml-1 text-4xl md:text-5xl lg:text-6xl font-bold">m</span>
            </span>
            <span className="text-7xl md:text-8xl lg:text-9xl font-bold mx-2">:</span>
            {/* Seconds */}
            <span className="text-center tracking-wider inline-flex items-baseline">
              <span>{String(seconds).padStart(2, '0')}</span>
              <span className="ml-1 text-4xl md:text-5xl lg:text-6xl font-bold">s</span>
            </span>
          </div>
        </div>

        {/* Timer Text - y = 581 */}
        <p className="absolute left-1/2 transform -translate-x-1/2 text-sm md:text-base text-white font-light whitespace-nowrap" style={{ top: '581px' }}>
          For your sign-up the countdown will drop 1 minute
        </p>
      </div>

      {/* Message Toast */}
      {message && (
        <div
          className={`fixed top-6 left-1/2 transform -translate-x-1/2 z-50 px-6 py-3 rounded-full text-sm font-medium transition-all duration-300 ${
            message.type === 'success' ? 'bg-[#7B2CBF]' : 'bg-red-500'
          } text-white shadow-lg`}
        >
          {message.text}
        </div>
      )}
    </main>
  );
}

