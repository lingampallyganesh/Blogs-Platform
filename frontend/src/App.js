import { useState, useEffect } from "react";
import "./App.css";
// Ensure icons are installed: npm install react-icons
import { 
  FiHome, FiFileText, FiMessageSquare, FiSettings, 
  FiEdit3, FiTrash2, FiCheck, FiLogOut, FiUsers, FiTrendingUp, 
  FiSearch, FiPlus, FiX, FiHeart, FiUser, FiLock, FiMail, FiShield,
  FiBookmark, FiGlobe, FiActivity, FiSave
} from "react-icons/fi";

// --- PROFESSIONAL MOCK DATABASE ---
const INITIAL_BLOGS = [
  { id: 1, title: "The Future of AI in Web Dev", category: "Tech", author: "Admin", date: "2026-10-24", status: "Live", views: "1.2k", likes: 342 },
  { id: 2, title: "Mastering React Hooks", category: "Coding", author: "John Doe", date: "2026-10-23", status: "Draft", views: "0", likes: 0 },
  { id: 3, title: "Minimalist UI Trends 2026", category: "Design", author: "Sarah Lee", date: "2026-10-22", status: "Live", views: "850", likes: 120 },
  { id: 4, title: "Python vs Node.js: The Verdict", category: "Tech", author: "Admin", date: "2026-10-20", status: "Live", views: "2.5k", likes: 500 },
  { id: 5, title: "Deploying to Vercel in 3 Steps", category: "DevOps", author: "Admin", date: "2026-10-18", status: "Pending", views: "0", likes: 0 },
  { id: 6, title: "Why TypeScript is Essential", category: "Coding", author: "John Doe", date: "2026-10-15", status: "Live", views: "3.1k", likes: 890 },
  { id: 7, title: "The Psychology of Colors", category: "Design", author: "Sarah Lee", date: "2026-10-12", status: "Live", views: "1.5k", likes: 210 },
];

const INITIAL_USERS = [
  { id: 1, name: "Admin User", email: "admin@blogsplatform.com", role: "Admin", status: "Active", joinDate: "Jan 2025" },
  { id: 2, name: "John Doe", email: "john@example.com", role: "Editor", status: "Active", joinDate: "Feb 2025" },
  { id: 3, name: "Sarah Lee", email: "sarah@design.com", role: "Author", status: "Inactive", joinDate: "Mar 2025" },
  { id: 4, name: "Mike Ross", email: "mike@reader.com", role: "Reader", status: "Active", joinDate: "Apr 2025" },
];

// --- USER DASHBOARD (READER ZONE) ---
function UserDashboard({ onLogout, user }) {
  const [activeTab, setActiveTab] = useState("feed");
  const [savedPosts, setSavedPosts] = useState([1, 4, 6]); // IDs of saved posts
  const [profileData, setProfileData] = useState({ ...user, bio: "Tech enthusiast and avid reader." });

  const toggleSave = (id) => {
    if (savedPosts.includes(id)) {
      setSavedPosts(savedPosts.filter(postId => postId !== id));
    } else {
      setSavedPosts([...savedPosts, id]);
    }
  };

  return (
    <div className="dashboard-layout">
      <div className="aurora-circle one"></div>
      <div className="aurora-circle two"></div>

      <aside className="glass-sidebar">
        <div className="sidebar-header"><h2>Reader<span>Zone</span></h2></div>
        <nav className="sidebar-nav">
          <button onClick={() => setActiveTab("feed")} className={activeTab === "feed" ? "active" : ""}><FiHome /> Latest Stories</button>
          <button onClick={() => setActiveTab("saved")} className={activeTab === "saved" ? "active" : ""}><FiBookmark /> Saved Library</button>
          <button onClick={() => setActiveTab("profile")} className={activeTab === "profile" ? "active" : ""}><FiUser /> My Profile</button>
        </nav>
        <div className="sidebar-footer"><button onClick={onLogout} className="logout-btn"><FiLogOut /> Sign Out</button></div>
      </aside>

      <main className="dashboard-content">
        <header className="content-header">
          <div className="header-title">
            <h1>{activeTab === "profile" ? "Account Settings" : `Welcome, ${user.name}`}</h1>
            <p>{activeTab === "profile" ? "Manage your personal information" : "Discover stories that matter."}</p>
          </div>
        </header>

        <div className="glass-panel animate-fade-in">
          {/* FEED TAB */}
          {activeTab === "feed" && (
             <div className="recent-list">
               <h3 className="section-title">Trending Now</h3>
               {INITIAL_BLOGS.filter(b => b.status === "Live").map(blog => (
                 <div key={blog.id} className="list-item">
                    <div className="item-info">
                      <h4>{blog.title}</h4>
                      <span className="meta">{blog.category} • by {blog.author} • {blog.views} reads</span>
                    </div>
                    <button className={`icon-btn ${savedPosts.includes(blog.id) ? 'active-heart' : ''}`} onClick={() => toggleSave(blog.id)}>
                      <FiBookmark />
                    </button>
                 </div>
               ))}
             </div>
          )}

          {/* SAVED TAB */}
          {activeTab === "saved" && (
            <div className="recent-list">
               <h3 className="section-title">Your Reading List</h3>
               {INITIAL_BLOGS.filter(b => savedPosts.includes(b.id)).map(blog => (
                 <div key={blog.id} className="list-item">
                    <div className="item-info">
                      <h4>{blog.title}</h4>
                      <span className="meta">{blog.category} • Saved on {new Date().toLocaleDateString()}</span>
                    </div>
                    <button className="icon-btn delete" onClick={() => toggleSave(blog.id)}><FiTrash2 /></button>
                 </div>
               ))}
               {savedPosts.length === 0 && <p className="empty-msg">You haven't bookmarked any stories yet.</p>}
            </div>
          )}

          {/* PROFILE TAB (Fully Functional UI) */}
          {activeTab === "profile" && (
            <div className="settings-wrapper">
               <div className="profile-header">
                  <div className="profile-avatar">{user.name.charAt(0)}</div>
                  <div className="profile-text">
                    <h3>{user.name}</h3>
                    <p>{user.email}</p>
                  </div>
               </div>
               
               <form className="settings-form" onSubmit={(e) => { e.preventDefault(); alert("Profile Updated!"); }}>
                  <div className="form-group">
                    <label>Full Name</label>
                    <input type="text" value={profileData.name} onChange={(e) => setProfileData({...profileData, name: e.target.value})} />
                  </div>
                  <div className="form-group">
                    <label>Email Address</label>
                    <input type="email" value={profileData.email} disabled className="disabled-input" />
                  </div>
                  <div className="form-group">
                    <label>Bio</label>
                    <textarea rows="3" value={profileData.bio} onChange={(e) => setProfileData({...profileData, bio: e.target.value})}></textarea>
                  </div>
                  <button className="create-btn full-width"><FiSave /> Save Changes</button>
               </form>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

// --- ADMIN DASHBOARD (ADMIN PANEL) ---
function AdminDashboard({ onLogout }) {
  const [activeTab, setActiveTab] = useState("overview");
  const [blogs, setBlogs] = useState(INITIAL_BLOGS);
  const [searchTerm, setSearchTerm] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [newPost, setNewPost] = useState({ title: "", category: "Tech", content: "" });

  const handlePublish = (e) => {
    e.preventDefault();
    const newBlogEntry = { id: Date.now(), title: newPost.title, category: newPost.category, author: "Admin", date: new Date().toISOString().split('T')[0], status: "Live", views: "0", likes: 0 };
    setBlogs([newBlogEntry, ...blogs]);
    setShowModal(false);
    setNewPost({ title: "", category: "Tech", content: "" });
    setActiveTab("posts");
  };

  const filteredBlogs = blogs.filter(blog => blog.title.toLowerCase().includes(searchTerm.toLowerCase()));

  return (
    <div className="dashboard-layout">
      <div className="aurora-circle one"></div>
      <div className="aurora-circle two"></div>

      <aside className="glass-sidebar">
        <div className="sidebar-header"><h2>Admin<span>Panel</span></h2></div>
        <nav className="sidebar-nav">
          <button onClick={() => setActiveTab("overview")} className={activeTab === "overview" ? "active" : ""}><FiHome /> Overview</button>
          <button onClick={() => setActiveTab("posts")} className={activeTab === "posts" ? "active" : ""}><FiFileText /> Manage Posts</button>
          <button onClick={() => setActiveTab("users")} className={activeTab === "users" ? "active" : ""}><FiUsers /> User Base</button>
          <button onClick={() => setActiveTab("settings")} className={activeTab === "settings" ? "active" : ""}><FiSettings /> Platform Settings</button>
        </nav>
        <div className="sidebar-footer"><button onClick={onLogout} className="logout-btn"><FiLogOut /> Sign Out</button></div>
      </aside>

      <main className="dashboard-content">
        <header className="content-header">
          <div className="header-title"><h1>{activeTab === "overview" ? "Dashboard Overview" : activeTab.charAt(0).toUpperCase() + activeTab.slice(1)}</h1><p>Welcome back, Admin</p></div>
          {activeTab === 'posts' && <button className="create-btn" onClick={() => setShowModal(true)}><FiEdit3 /> Write Post</button>}
        </header>

        <div className="glass-panel animate-fade-in">
          {activeTab === "overview" && (
             <div className="stats-grid">
                <div className="stat-card purple"><div className="icon-box"><FiFileText /></div><div className="stat-info"><h3>Total Articles</h3><div className="number">{blogs.length}</div><span className="trend positive"><FiTrendingUp/> +12% this week</span></div></div>
                <div className="stat-card blue"><div className="icon-box"><FiUsers /></div><div className="stat-info"><h3>Total Users</h3><div className="number">{INITIAL_USERS.length}</div><span className="trend positive"><FiTrendingUp/> +5% this week</span></div></div>
                <div className="stat-card pink"><div className="icon-box"><FiActivity /></div><div className="stat-info"><h3>Engagement</h3><div className="number">8.4k</div><span className="trend positive"><FiTrendingUp/> +18% this week</span></div></div>
             </div>
          )}

          {activeTab === "posts" && (
            <div className="posts-wrapper">
              <div className="table-controls">
                <div className="glass-search"><FiSearch /><input type="text" placeholder="Search articles..." value={searchTerm} onChange={e=>setSearchTerm(e.target.value)} /></div>
              </div>
              <table className="glass-table">
                <thead><tr><th>Title</th><th>Category</th><th>Views</th><th>Status</th><th>Actions</th></tr></thead>
                <tbody>
                  {filteredBlogs.map(blog => (
                    <tr key={blog.id}>
                      <td className="title-cell">{blog.title}</td>
                      <td><span className="category-pill">{blog.category}</span></td>
                      <td>{blog.views}</td>
                      <td><span className={`status-badge ${blog.status.toLowerCase()}`}>{blog.status}</span></td>
                      <td><div className="action-row"><button className="icon-btn edit"><FiEdit3 /></button><button className="icon-btn delete" onClick={() => setBlogs(blogs.filter(b=>b.id!==blog.id))}><FiTrash2 /></button></div></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {activeTab === "users" && (
             <table className="glass-table">
               <thead><tr><th>Name</th><th>Email</th><th>Role</th><th>Status</th><th>Joined</th></tr></thead>
               <tbody>
                 {INITIAL_USERS.map(u => (
                   <tr key={u.id}>
                     <td><div className="user-cell"><div className="user-avatar-sm">{u.name.charAt(0)}</div>{u.name}</div></td>
                     <td>{u.email}</td>
                     <td><span className="role-badge">{u.role}</span></td>
                     <td><span className={`status-dot ${u.status.toLowerCase()}`}></span> {u.status}</td>
                     <td>{u.joinDate}</td>
                   </tr>
                 ))}
               </tbody>
             </table>
          )}
          
          {/* SETTINGS TAB (Fully Populated) */}
          {activeTab === "settings" && (
            <div className="settings-wrapper">
              <div className="settings-section">
                <h3><FiGlobe /> General Configuration</h3>
                <div className="form-group"><label>Site Name</label><input type="text" defaultValue="Blogs Platform" /></div>
                <div className="form-group"><label>Support Email</label><input type="email" defaultValue="support@blogsplatform.com" /></div>
              </div>
              <div className="settings-section">
                <h3><FiShield /> Security & Access</h3>
                <div className="toggle-row">
                   <div className="toggle-info"><label>Maintenance Mode</label><p>Disable public access temporarily</p></div>
                   <label className="switch"><input type="checkbox" /><span className="slider round"></span></label>
                </div>
                <div className="toggle-row">
                   <div className="toggle-info"><label>Allow User Registration</label><p>Open signups for new readers</p></div>
                   <label className="switch"><input type="checkbox" defaultChecked /><span className="slider round"></span></label>
                </div>
              </div>
              <button className="create-btn full-width"><FiSave /> Save Configuration</button>
            </div>
          )}
        </div>
      </main>

      {showModal && (
        <div className="modal-overlay">
          <div className="glass-modal-card">
            <div className="modal-header"><h3>Create New Post</h3><button onClick={() => setShowModal(false)}><FiX /></button></div>
            <form className="modal-form" onSubmit={handlePublish}>
              <div className="form-group"><label>Title</label><input type="text" value={newPost.title} onChange={e=>setNewPost({...newPost, title: e.target.value})} required /></div>
              <div className="form-group"><label>Category</label><select value={newPost.category} onChange={e=>setNewPost({...newPost, category: e.target.value})}><option>Tech</option><option>Design</option><option>Coding</option></select></div>
              <div className="form-group"><label>Content</label><textarea rows="4" value={newPost.content} onChange={e=>setNewPost({...newPost, content: e.target.value})} required></textarea></div>
              <button className="create-btn full-width"><FiPlus /> Publish Now</button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

// --- AUTH COMPONENT (Login / Signup) ---
export default function App() {
  const [view, setView] = useState("login");
  const [role, setRole] = useState("user");
  const [formData, setFormData] = useState({ name: "", email: "", password: "", remember: false });
  const [error, setError] = useState("");
  const [appState, setAppState] = useState("auth"); 
  const [currentUser, setCurrentUser] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError(""); // Clear previous errors
    
    if (view === "signup") {
       if (formData.name && formData.email && formData.password) {
         setCurrentUser({ name: formData.name, email: formData.email });
         setAppState("user-dash");
       } else { setError("All fields are required"); }
    } else {
       if (role === "admin") {
         if (formData.email === "admin@blogsplatform.com" && formData.password === "Blog@123") {
           setAppState("admin-dash");
         } else { setError("Invalid Admin Credentials"); }
       } else {
         if (formData.email && formData.password) {
           setCurrentUser({ name: "Reader One", email: formData.email });
           setAppState("user-dash");
         } else { setError("Invalid credentials"); }
       }
    }
  };

  if (appState === "admin-dash") return <AdminDashboard onLogout={() => setAppState("auth")} />;
  if (appState === "user-dash") return <UserDashboard user={currentUser} onLogout={() => setAppState("auth")} />;

  return (
    <div className="login-body">
      <div className="aurora-circle one"></div>
      <div className="aurora-circle two"></div>

      <div className="login-card">
        {/* SIDE-BY-SIDE TOGGLE */}
        {view === "login" && (
          <div className="login-mode-toggle">
            <button className={role === "user" ? "active" : ""} onClick={() => {setRole("user"); setError("");}}><FiUser style={{marginRight:6}}/> Reader Login</button>
            <button className={role === "admin" ? "active" : ""} onClick={() => {setRole("admin"); setError("");}}><FiShield style={{marginRight:6}}/> Admin Portal</button>
          </div>
        )}

        <div className="login-header">
          <h1>{view === "signup" ? "Create Account" : role === "admin" ? "Admin Access" : "Welcome Back"}</h1>
          <p>{view === "signup" ? "Join our community of creators" : role === "admin" ? "Secure Dashboard Login" : "Sign in to access your library"}</p>
        </div>

        <form onSubmit={handleSubmit}>
          {error && <div className="error-message">{error}</div>}
          
          {view === "signup" && (
            <div className="input-group">
              <label>Full Name <span className="req">*</span></label>
              <div className="icon-input"><FiUser className="input-icon" /><input type="text" placeholder="John Doe" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} /></div>
            </div>
          )}

          <div className="input-group">
            <label>Email Address <span className="req">*</span></label>
            <div className="icon-input"><FiMail className="input-icon" /><input type="email" placeholder={role === "admin" ? "admin@blogsplatform.com" : "name@example.com"} value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} /></div>
          </div>

          <div className="input-group">
            <label>Password <span className="req">*</span></label>
            <div className="icon-input"><FiLock className="input-icon" /><input type="password" placeholder="••••••••" value={formData.password} onChange={e => setFormData({...formData, password: e.target.value})} /></div>
          </div>

          {/* CHECKBOX AND FORGOT PASSWORD */}
          {view === "login" && (
             <div className="form-extras">
               <label className="checkbox-container">
                 <input type="checkbox" checked={formData.remember} onChange={(e) => setFormData({...formData, remember: e.target.checked})} />
                 <span className="checkmark"></span> Remember me
               </label>
               <span className="forgot-link">Forgot Password?</span>
             </div>
          )}

          <button className="login-btn">{view === "signup" ? "Create Account" : "Secure Login"}</button>
        </form>

        <div className="login-footer">
          {role !== "admin" && (
            <p>{view === "signup" ? "Already have an account? " : "New to Blogs Platform? "}<span className="toggle-link" onClick={() => { setView(view === "login" ? "signup" : "login"); setError(""); }}>{view === "signup" ? "Sign In" : "Register Now"}</span></p>
          )}
          {role === "admin" && view === "login" && <p style={{fontSize: '0.8rem', opacity: 0.6}}>Restricted to Authorized Personnel Only</p>}
        </div>
      </div>
    </div>
  );
}