import React, { useState } from 'react';

export default function FAQ() {
  const [showFAQ, setShowFAQ] = useState(false);

  return (
    <div>
      <button onClick={() => setShowFAQ(!showFAQ)}>
        {showFAQ ? 'Hide FAQ' : 'Show FAQ'}
      </button>

      {/* Conditional rendering */}
      {showFAQ && (
        <div className="faq-content">
          <h3>Frequently Asked Questions</h3>
          <ul>
            <li><strong>Q:</strong> What is React?</li>
            <li><strong>A:</strong> A JavaScript library for building UIs.</li>
            <li><strong>Q:</strong> How does useState work?</li>
            <li><strong>A:</strong> It adds state to functional components.</li>
            <li><strong>Q:</strong>What is JSX?</li>
            <li><strong>A:</strong>JSX (JavaScript XML) is a syntax extension that allows writing HTML inside JavaScript.</li>
            <li><strong>Q:</strong>What is useEffect in React?</li>
            <li><strong>A:</strong>useEffect is a Hook used for handling side effects (API calls, subscriptions, timers, DOM updates).</li>
          </ul>
        </div>
      )}
    </div>
  );
}
