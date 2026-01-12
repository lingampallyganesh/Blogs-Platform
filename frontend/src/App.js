import React, { useState, useEffect } from 'react';
import axios from 'axios';
import ReactQuill from 'react-quill'; 
import 'react-quill/dist/quill.snow.css'; 
import './App.css';

function App() {
  const [posts, setPosts] = useState([]);
  const [token, setToken] = useState(localStorage.getItem('token'));
  
  // Login States
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  
  // Post States
  const [title, setTitle] = useState('');
  const [content, setContent] = useState(''); 

  // Comment State
  const [commentText, setCommentText] = useState({}); 

  useEffect(() => { fetchPosts(); }, []);

  const fetchPosts = async () => {
    try {
      const res = await axios.get('http://127.0.0.1:5000/api/posts/');
      setPosts(res.data);
    } catch (error) { console.error("Error fetching posts:", error); }
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('http://127.0.0.1:5000/api/auth/login', { username, password });
      setToken(res.data.access_token);
      localStorage.setItem('token', res.data.access_token);
      alert("Login Successful");
    } catch (error) { alert("Login Failed. Try admin / password"); }
  };

  const handlePublish = async (e) => {
    e.preventDefault();
    if (!token) return alert("Login required!");
    try {
      const headers = { Authorization: `Bearer ${token}` };
      await axios.post('http://127.0.0.1:5000/api/posts/', { title, content }, { headers });
      setTitle('');
      setContent('');
      fetchPosts();
    } catch (error) { console.error("Error publishing:", error); }
  };

  const handleComment = async (postId) => {
    const text = commentText[postId];
    if (!text) return;
    try {
      await axios.post(`http://127.0.0.1:5000/api/posts/${postId}/comments`, { content: text });
      setCommentText({ ...commentText, [postId]: '' }); 
      fetchPosts(); 
    } catch (error) { console.error("Error commenting:", error); }
  };

  const handleLogout = () => {
    setToken(null);
    localStorage.removeItem('token');
  };

  return (
    <div style={{ padding: '20px', maxWidth: '800px', margin: '0 auto', fontFamily: 'Arial' }}>
      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
        <h1>Advanced Blog Platform</h1>
        {token && <button onClick={handleLogout} style={{background: 'red', color: 'white', border: 'none', padding: '5px 10px'}}>Logout</button>}
      </div>

      {!token ? (
        <div style={{ background: '#f4f4f4', padding: '20px', borderRadius: '8px', marginBottom: '20px' }}>
          <h3>Admin Login</h3>
          <form onSubmit={handleLogin}>
            <input placeholder="Username" value={username} onChange={e => setUsername(e.target.value)} style={{marginRight: '10px'}} />
            <input type="password" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} style={{marginRight: '10px'}} />
            <button type="submit">Login</button>
          </form>
          <small>Hint: Use <b>admin</b> and <b>password</b></small>
        </div>
      ) : (
        <div style={{ background: '#d4edda', padding: '20px', borderRadius: '8px', marginBottom: '20px' }}>
          <h3>Create New Post (Rich Text)</h3>
          <input 
            placeholder="Post Title" 
            value={title} 
            onChange={e => setTitle(e.target.value)} 
            style={{width: '100%', marginBottom: '10px', padding: '5px'}} 
          />
          <ReactQuill theme="snow" value={content} onChange={setContent} style={{background: 'white', height: '150px', marginBottom: '50px'}} />
          <button onClick={handlePublish} style={{marginTop: '10px', padding: '10px 20px', background: 'green', color: 'white', border: 'none'}}>Publish Post</button>
        </div>
      )}

      <hr />
      <h2>Latest Articles</h2>
      {posts.map(post => (
        <div key={post.id} style={{ border: '1px solid #ddd', padding: '20px', marginBottom: '20px', borderRadius: '5px' }}>
          <h2 style={{color: '#333'}}>{post.title}</h2>
          <div dangerouslySetInnerHTML={{ __html: post.content }} />
          <div style={{ background: '#f9f9f9', padding: '15px', marginTop: '20px', borderRadius: '5px' }}>
            <h4>Comments ({post.comments ? post.comments.length : 0})</h4>
            {post.comments && post.comments.map(c => (
              <div key={c.id} style={{ borderBottom: '1px solid #eee', padding: '5px 0' }}>
                <p style={{margin: 0}}>💬 {c.content}</p>
              </div>
            ))}
            <div style={{marginTop: '10px'}}>
              <input 
                placeholder="Write a comment..." 
                value={commentText[post.id] || ''} 
                onChange={e => setCommentText({...commentText, [post.id]: e.target.value})}
                style={{ width: '70%', marginRight: '10px', padding: '5px' }}
              />
              <button onClick={() => handleComment(post.id)}>Post</button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default App;