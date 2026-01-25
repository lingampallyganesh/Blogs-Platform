import { useState } from "react";
import "./App.css";
import { 
  FiHome, FiFileText, FiMessageSquare, FiSettings, 
  FiEdit3, FiTrash2, FiCheck, FiLogOut, FiUsers, FiTrendingUp, 
  FiSearch, FiPlus, FiX, FiSave, FiShield, FiGlobe 
} from "react-icons/fi";

// --- MOCK DATABASE ---
const INITIAL_BLOGS = [
  { id: 1, title: "The Future of AI in Web Dev", category: "Tech", author: "Admin", date: "2026-10-24", status: "Live", views: "1.2k" },
  { id: 2, title: "Mastering React Hooks", category: "Coding", author: "John Doe", date: "2026-10-23", status: "Draft", views: "0" },
  { id: 3, title: "Minimalist UI Trends", category: "Design", author: "Sarah Lee", date: "2026-10-22", status: "Live", views: "850" },
  { id: 4, title: "Python vs Node.js", category: "Tech", author: "Admin", date: "2026-10-20", status: "Live", views: "2.5k" },
  { id: 5, title: "Deploying to Vercel", category: "DevOps", author: "Admin", date: "2026-10-18", status: "Pending", views: "0" },
];

const INITIAL_COMMENTS = [
  { id: 1, user: "Alice", post: "React Hooks", text: "Great tutorial! Helped me a lot.", status: "Pending" },
  { id: 2, user: "SpamBot", post: "AI Future", text: "Click here for free crypto!", status: "Flagged" },
];

const INITIAL_USERS = [
  { id: 1, name: "Admin User", email: "admin@blogsplatform.com", role: "Admin", status: "Active" },
  { id: 2, name: "John Doe", email: "john@example.com", role: "Editor", status: "Active" },
  { id: 3, name: "Sarah Lee", email: "sarah@design.com", role: "Author", status: "Inactive" },
  { id: 4, name: "Mike Ross", email: "mike@legal.com", role: "Subscriber", status: "Active" },
];

// --- DASHBOARD COMPONENT ---
function Dashboard({ onLogout }) {
  const [activeTab, setActiveTab] = useState("overview");
  
  // Data States
  const [blogs, setBlogs] = useState(INITIAL_BLOGS);
  const [comments, setComments] = useState(INITIAL_COMMENTS);
  const [users, setUsers] = useState(INITIAL_USERS);
  
  // UI States
  const [searchTerm, setSearchTerm] = useState("");
  const [showModal, setShowModal] = useState(false);

  // --- NEW: FORM STATE (To capture what you type) ---
  const [newPost, setNewPost] = useState({
    title: "",
    category: "Tech",
    content: ""
  });

  // -- Actions --
  
  // 1. Create Post Logic
  const handlePublish = (e) => {
    e.preventDefault(); // Stop page reload
    
    // Create the new object
    const newBlogEntry = {
      id: Date.now(), // Unique ID based on time
      title: newPost.title,
      category: newPost.category,
      author: "Admin", // Hardcoded for now
      date: new Date().toISOString().split('T')[0], // Today's date
      status: "Live",
      views: "0"
    };

    // Add to top of list
    setBlogs([newBlogEntry, ...blogs]);
    
    // Close & Reset
    setShowModal(false);
    setNewPost({ title: "", category: "Tech", content: "" });
    
    // Optional: Switch to posts tab to see it
    setActiveTab("posts");
  };

  const filteredBlogs = blogs.filter(blog => blog.title.toLowerCase().includes(searchTerm.toLowerCase()));
  const filteredUsers = users.filter(user => user.name.toLowerCase().includes(searchTerm.toLowerCase()));

  const handleDeletePost = (id) => {
    if(window.confirm("Delete this post?")) setBlogs(blogs.filter(b => b.id !== id));
  };

  const handleDeleteUser = (id) => {
    if(window.confirm("Remove this user?")) setUsers(users.filter(u => u.id !== id));
  };

  return (
    <div className="dashboard-layout">
      {/* Aurora Background */}
      <div className="aurora-circle one"></div>
      <div className="aurora-circle two"></div>

      {/* Sidebar */}
      <aside className="glass-sidebar">
        <div className="sidebar-header">
          <h2>Admin<span>Panel</span></h2>
        </div>
        
        <nav className="sidebar-nav">
          <button onClick={() => setActiveTab("overview")} className={activeTab === "overview" ? "active" : ""}>
            <FiHome /> Overview
          </button>
          <button onClick={() => setActiveTab("posts")} className={activeTab === "posts" ? "active" : ""}>
            <FiFileText /> Manage Posts
          </button>
          <button onClick={() => setActiveTab("comments")} className={activeTab === "comments" ? "active" : ""}>
            <FiMessageSquare /> Moderation <span className="notif-badge">{comments.length}</span>
          </button>
          <button onClick={() => setActiveTab("users")} className={activeTab === "users" ? "active" : ""}>
            <FiUsers /> Users
          </button>
          <button onClick={() => setActiveTab("settings")} className={activeTab === "settings" ? "active" : ""}>
            <FiSettings /> Settings
          </button>
        </nav>

        <div className="sidebar-footer">
          <button onClick={onLogout} className="logout-btn">
            <FiLogOut /> Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="dashboard-content">
        <header className="content-header">
          <div className="header-title">
            <h1>{activeTab.charAt(0).toUpperCase() + activeTab.slice(1)}</h1>
            <p>Welcome back, Admin</p>
          </div>
          {/* Always show button if in posts tab */}
          {activeTab === 'posts' && (
            <button className="create-btn" onClick={() => setShowModal(true)}>
              <FiEdit3 /> Write New Post
            </button>
          )}
        </header>

        <div className="glass-panel animate-fade-in">
          
          {/* --- TAB 1: OVERVIEW --- */}
          {activeTab === "overview" && (
            <>
              <div className="stats-grid">
                <div className="stat-card purple">
                  <div className="icon-box"><FiFileText /></div>
                  <div className="stat-info">
                    <h3>Total Articles</h3>
                    <div className="number">{blogs.length}</div>
                    <div className="trend positive"><FiTrendingUp /> +12%</div>
                  </div>
                </div>
                <div className="stat-card blue">
                  <div className="icon-box"><FiUsers /></div>
                  <div className="stat-info">
                    <h3>Total Users</h3>
                    <div className="number">{users.length}</div>
                    <div className="trend positive"><FiTrendingUp /> +5%</div>
                  </div>
                </div>
                <div className="stat-card pink">
                  <div className="icon-box"><FiMessageSquare /></div>
                  <div className="stat-info">
                    <h3>Pending Comments</h3>
                    <div className="number">{comments.length}</div>
                    <div className="trend warning">Action Needed</div>
                  </div>
                </div>
              </div>

              <h3 className="section-title">Recent Activity</h3>
              <div className="recent-list">
                {blogs.slice(0, 3).map(blog => (
                  <div key={blog.id} className="list-item">
                    <div className="item-info">
                      <h4>{blog.title}</h4>
                      <span className="meta">Published • {blog.category} • {blog.date}</span>
                    </div>
                    <span className={`status-badge ${blog.status.toLowerCase()}`}>{blog.status}</span>
                  </div>
                ))}
              </div>
            </>
          )}

          {/* --- TAB 2: MANAGE POSTS --- */}
          {activeTab === "posts" && (
            <div className="posts-wrapper">
              <div className="table-controls">
                <div className="glass-search">
                  <FiSearch />
                  <input type="text" placeholder="Search posts..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />
                </div>
              </div>
              <table className="glass-table">
                <thead>
                  <tr>
                    <th>Title</th>
                    <th>Category</th>
                    <th>Author</th>
                    <th>Date</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredBlogs.map(blog => (
                    <tr key={blog.id}>
                      <td className="title-cell">{blog.title}</td>
                      <td><span className="category-pill">{blog.category}</span></td>
                      <td>{blog.author}</td>
                      <td>{blog.date}</td>
                      <td><span className={`status-badge ${blog.status.toLowerCase()}`}>{blog.status}</span></td>
                      <td>
                        <div className="action-row">
                          <button className="icon-btn edit"><FiEdit3 /></button>
                          <button className="icon-btn delete" onClick={() => handleDeletePost(blog.id)}><FiTrash2 /></button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* --- TAB 3: MODERATION --- */}
          {activeTab === "comments" && (
            <div className="comments-wrapper">
              <h3 className="section-title">Pending Approvals</h3>
              {comments.map(c => (
                <div key={c.id} className="list-item comment-item">
                   <div className="item-info">
                      <h4>{c.user} <span className="meta">on {c.post}</span></h4>
                      <p className="comment-text">"{c.text}"</p>
                   </div>
                   <div className="action-row">
                      <button className="action-btn approve" onClick={() => setComments(comments.filter(x => x.id !== c.id))}><FiCheck /> Approve</button>
                      <button className="action-btn delete" onClick={() => setComments(comments.filter(x => x.id !== c.id))}><FiTrash2 /> Remove</button>
                   </div>
                </div>
              ))}
              {comments.length === 0 && <p className="empty-msg">No pending comments.</p>}
            </div>
          )}

          {/* --- TAB 4: USERS --- */}
          {activeTab === "users" && (
            <div className="users-wrapper">
              <div className="table-controls">
                <div className="glass-search">
                  <FiSearch />
                  <input type="text" placeholder="Search users..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />
                </div>
                <button className="create-btn small"><FiPlus /> Add User</button>
              </div>
              <table className="glass-table">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Role</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredUsers.map(user => (
                    <tr key={user.id}>
                      <td className="title-cell">{user.name}</td>
                      <td>{user.email}</td>
                      <td><span className={`role-badge ${user.role.toLowerCase()}`}>{user.role}</span></td>
                      <td><span className={`status-dot ${user.status.toLowerCase()}`}></span> {user.status}</td>
                      <td>
                        <div className="action-row">
                          <button className="icon-btn edit"><FiEdit3 /></button>
                          <button className="icon-btn delete" onClick={() => handleDeleteUser(user.id)}><FiTrash2 /></button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* --- TAB 5: SETTINGS --- */}
          {activeTab === "settings" && (
            <div className="settings-wrapper">
              <div className="settings-section">
                <h3><FiGlobe /> General Settings</h3>
                <div className="form-group">
                  <label>Site Title</label>
                  <input type="text" defaultValue="Blogs Platform" />
                </div>
                <div className="form-group">
                  <label>Tagline</label>
                  <input type="text" defaultValue="Where creators publish stories that matter" />
                </div>
              </div>

              <div className="settings-section">
                <h3><FiShield /> Security</h3>
                <div className="form-group">
                  <label>Admin Email</label>
                  <input type="email" defaultValue="admin@blogsplatform.com" />
                </div>
                <div className="toggle-row">
                   <div className="toggle-info">
                      <label>Maintenance Mode</label>
                      <p>Prevent visitors from accessing the site</p>
                   </div>
                   <label className="switch">
                      <input type="checkbox" />
                      <span className="slider round"></span>
                   </label>
                </div>
              </div>

              <div className="settings-footer">
                <button className="create-btn full-width"><FiSave /> Save Changes</button>
              </div>
            </div>
          )}

        </div>
      </main>

      {/* CREATE POST MODAL (UPDATED) */}
      {showModal && (
        <div className="modal-overlay">
          <div className="glass-modal-card">
            <div className="modal-header">
              <h3>Create New Post</h3>
              <button onClick={() => setShowModal(false)}><FiX /></button>
            </div>
            
            {/* The Actual Form Logic */}
            <form className="modal-form" onSubmit={handlePublish}>
              <div className="form-group">
                <label>Blog Title</label>
                <input 
                  type="text" 
                  placeholder="Enter title..." 
                  required
                  value={newPost.title}
                  onChange={(e) => setNewPost({...newPost, title: e.target.value})}
                />
              </div>
              <div className="form-group">
                <label>Category</label>
                <select 
                  value={newPost.category}
                  onChange={(e) => setNewPost({...newPost, category: e.target.value})}
                >
                  <option>Tech</option>
                  <option>Design</option>
                  <option>Coding</option>
                  <option>DevOps</option>
                </select>
              </div>
              <div className="form-group">
                <label>Content</label>
                <textarea 
                  rows="5" 
                  placeholder="Content..."
                  required
                  value={newPost.content}
                  onChange={(e) => setNewPost({...newPost, content: e.target.value})}
                ></textarea>
              </div>
              <button type="submit" className="create-btn full-width"><FiPlus /> Publish</button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

// --- MAIN APP (LOGIN) ---
export default function App() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();
    if (email === "admin@blogsplatform.com" && password === "Blog@123") {
      setIsLoggedIn(true);
    } else {
      setError("Invalid credentials");
    }
  };

  if (isLoggedIn) return <Dashboard onLogout={() => setIsLoggedIn(false)} />;

  return (
    <div className="login-body">
      <div className="aurora-circle one"></div>
      <div className="aurora-circle two"></div>
      <div className="login-card">
        <div className="login-header"><h1>Blogs Platform</h1><p>Admin Login</p></div>
        <form onSubmit={handleLogin}>
          {error && <div className="error-message">{error}</div>}
          <div className="input-group"><label>Email</label><input type="email" value={email} onChange={e=>setEmail(e.target.value)} /></div>
          <div className="input-group"><label>Password</label><input type="password" value={password} onChange={e=>setPassword(e.target.value)} /></div>
          <button className="login-btn">Sign In</button>
        </form>
      </div>
    </div>
  );
}