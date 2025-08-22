import React, { useState, useEffect, useRef } from 'react';

const DEFAULT_TEXT = 'The quick brown fox jumps over the lazy dog.';
const TIMER_DURATION = 60; // seconds

function TypingBox({ text = DEFAULT_TEXT, duration = TIMER_DURATION }) {
  const [userInput, setUserInput] = useState('');
  const [timer, setTimer] = useState(duration);
  const [isActive, setIsActive] = useState(false);
  const [wpm, setWpm] = useState(0);
  const [accuracy, setAccuracy] = useState(100);
  const inputRef = useRef(null);

  useEffect(() => {
    let interval = null;
    if (isActive && timer > 0) {
      interval = setInterval(() => {
        setTimer((prev) => prev - 1);
      }, 1000);
    } else if (timer === 0) {
      setIsActive(false);
    }
    return () => clearInterval(interval);
  }, [isActive, timer]);

  useEffect(() => {
    if (isActive) {
      const wordsTyped = userInput.trim().split(/\s+/).length;
      const timeElapsed = duration - timer;
      setWpm(timeElapsed > 0 ? Math.round((wordsTyped / timeElapsed) * 60) : 0);
      const correctChars = text.split('').filter((char, idx) => userInput[idx] === char).length;
      setAccuracy(userInput.length > 0 ? Math.round((correctChars / userInput.length) * 100) : 100);
    }
  }, [userInput, timer, isActive, text, duration]);

  const handleInputChange = (e) => {
    if (!isActive) setIsActive(true);
    if (timer > 0) setUserInput(e.target.value);
  };

  const getHighlightedText = () => {
    return text.split('').map((char, idx) => {
      let color = '';
      if (userInput[idx] == null) color = '';
      else if (userInput[idx] === char) color = 'green';
      else color = 'red';
      return (
        <span key={idx} style={{ color }}>{char}</span>
      );
    });
  };

  const resetTest = () => {
    setUserInput('');
    setTimer(duration);
    setIsActive(false);
    setWpm(0);
    setAccuracy(100);
    if (inputRef.current) inputRef.current.focus();
  };

  return (
    <div className="typing-box">
      <div className="typing-text" style={{ fontSize: '1.2em', marginBottom: '1em' }}>
        {getHighlightedText()}
      </div>
      <textarea
        ref={inputRef}
        value={userInput}
        onChange={handleInputChange}
        disabled={timer === 0}
        rows={3}
        style={{ width: '100%', fontSize: '1.1em', marginBottom: '1em' }}
        placeholder="Start typing here..."
      />
      <div className="typing-stats" style={{ marginBottom: '1em' }}>
        <span>⏱️ Time Left: {timer}s</span> | <span>WPM: {wpm}</span> | <span>Accuracy: {accuracy}%</span>
      </div>
      <button onClick={resetTest} style={{ padding: '0.5em 1em' }}>Reset</button>
    </div>
  );
}

export default TypingBox;
