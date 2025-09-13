import React, { useState, useEffect } from 'react';

const PostList = ({ apiBaseUrl, GetMessageFromHost, returnMyIncome }) => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [name, setName] = useState('Not Set');

  useEffect(() => {
    const fetchedName = GetMessageFromHost();
    setName(fetchedName);
    returnMyTaxableIncome();
  }, []);

  const fetchPosts = async () => {
    try {
      setLoading(true);
      setError(null);
      const res = await fetch(`${apiBaseUrl}/posts`);
      // const res = await fetch("https://jsonplaceholder.typicode.com/posts?_limit=5");
      if (!res.ok) throw new Error('Failed to fetch posts');
      const data = await res.json();
      setPosts(data);
    } catch (e) {
      setError(e.message || 'Unknown error');
    } finally {
      setLoading(false);
    }
  };
  const income = 25000;
  const returnMyTaxableIncome = async (income) => {
    return returnMyIncome(income);
  };

  return (
    <div style={{ border: '1px solid #ddd', padding: 16, borderRadius: 8 }}>
      <h2>Welcome: {name}</h2>
      <h2>Remote Component: Posts</h2>
      <button onClick={fetchPosts} style={{ padding: '8px 12px' }}>
        Load Posts
      </button>
      {loading && <p>Loading…</p>}
      {error && <p style={{ color: 'red' }}>Error: {error}</p>}
      {!loading && !error && posts.length > 0 && (
        <ul style={{ marginTop: 12 }}>
          {posts.map((p) => (
            <li key={p.id}>
              <strong>{p.title}</strong>
            </li>
          ))}
        </ul>
      )}
      <button
        onClick={() => returnMyTaxableIncome(income + 3000)}
        style={{ padding: '8px 12px' }}
      >
        Share income
      </button>
    </div>
  );
};

export default PostList;
