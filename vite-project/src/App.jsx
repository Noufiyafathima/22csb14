import { BrowserRouter as Router, Routes, Route, useParams, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";

function Home({ urls, addUrl }) {
  const [input, setInput] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!input.trim()) return;
    addUrl(input);
    setInput("");
  };

  return (
    <div style={{ padding: "50px" }}
    >
      <h1>URL Shortener</h1>
      <form onSubmit={handleSubmit}>
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Enter long URL"
          style={{ width: "300px" }}
        />
        <button type="submit">Shorten URL</button>
      </form>

      <h2>Shortened Links</h2>
      <ul>
        {Object.entries(urls).map(([short, long]) => (
          <li key={short}>
            <a href={`/${short}`} target="_blank" rel="noreferrer">
              {window.location.origin}/{short}
            </a>{" "}
            → {long}
          </li>
        ))}
      </ul>
    </div>
  );
}

function RedirectPage({ urls }) {
  const { shortId } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    if (urls[shortId]) {
      window.location.href = urls[shortId]; 
    } else {
      alert("Invalid short URL!");
      navigate("/");
    }
  }, [shortId, urls, navigate]);

  return <p>Redirecting...</p>;
}

function App() {
  const [urls, setUrls] = useState({});

  const addUrl = (longUrl) => {
  let url = longUrl.trim();

  if (!/^https?:\/\//i.test(url)) {
    url = "https://" + url;
  }

  const shortId = Math.random().toString(36).substring(2, 7); 
  setUrls({ ...urls, [shortId]: url });
};


  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home urls={urls} addUrl={addUrl} />} />
        <Route path="/:shortId" element={<RedirectPage urls={urls} />} />
      </Routes>
    </Router>
  );
}

export default App;
