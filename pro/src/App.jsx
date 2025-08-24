import React, { useEffect, useState } from 'react';
import axios from 'axios';

const App = () => {
  const [quotes, setQuotes] = useState([]);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    axios.get("http://localhost:3000/quotes")
      .then(res => {
        setQuotes(res.data);
      })
      .catch(err => {
        console.error("Error fetching quotes:", err);
      });
  }, []);

  const nextQuote = () => {
    setIndex((prev) => (prev + 1) % quotes.length);
  };

  return (
    <div className="flex h-screen bg-gray-900 justify-center items-center text-white flex-col">
      <h1 className="text-xl mb-6">Daily Quotes</h1>

      {quotes.length > 0 && (
        <div className="bg-gray-800 p-6 rounded-lg max-w-md text-center">
          <p className="text-lg mb-4">{quotes[index].text}</p> {/* ✅ fixed */}
          <button
            onClick={nextQuote}
            className="bg-blue-500 hover:bg-blue-600 px-4 py-2 rounded-lg"
          >
            Next Quote
          </button>
        </div>
      )}
    </div>
  );
};

export default App;
