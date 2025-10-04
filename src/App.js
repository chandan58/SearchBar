import './App.css';
import React, { useState, useEffect } from 'react';

function App() {
  const [input, setInput] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [showResults, setShowResults] = useState(false);
  const [cache, setCache] = useState({})

  const fetchResult = async () => {
    if(cache[input]){
      setSearchResults(cache[input])
      return 
    }
    const data = await fetch('https://dummyjson.com/recipes/search?q=' + input);
    const result = await data.json();
    setSearchResults(result?.recipes);
    setCache((prev) => ({...prev, [input]: result?.recipes}))
  };
  useEffect(() => {
    const timer = setTimeout(fetchResult, 300);
    return () => {
      clearTimeout(timer);
    };
  }, [input]);
  return (
    <>
      <div>Search Bar Component</div>
      <input
        type="text"
        className="seacrh_box"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onFocus={() => setShowResults(true)}
        onBlur={() => setShowResults(false)}
      />
      {showResults && (
        <div className="search_container">
          {searchResults.map((e) => (
            <span key={e.id} className="search_result">
              {e.name}
            </span>
          ))}
        </div>
      )}
    </>
  );
}

export default App;
