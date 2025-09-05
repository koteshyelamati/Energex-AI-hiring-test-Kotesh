import { Routes, Route, Link, useNavigate } from 'react-router-dom'
import Login from './components/Login'
import Register from './components/Register'
import PostList from './components/PostList'
import AddPost from './components/AddPost'
import ProtectedRoute from './components/ProtectedRoute'

export default function App() {
  const navigate = useNavigate()
  const token = localStorage.getItem('token')

  const logout = () => {
    localStorage.removeItem('token')
    navigate('/login')
  }

  return (
    <div style={{ maxWidth: 720, margin: '24px auto', padding: '0 16px', fontFamily: 'system-ui, sans-serif' }}>
      <nav style={{ display: 'flex', gap: 12, marginBottom: 24 }}>
        <Link to="/posts">Posts</Link>
        <Link to="/add">Add Post</Link>
        {!token ? (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
          </>
        ) : (
          <button onClick={logout} style={{ marginLeft: 'auto' }}>Logout</button>
        )}
      </nav>

      <Routes>
        <Route path="/" element={<PostList />} />
        <Route path="/posts" element={<PostList />} />
        <Route
          path="/add"
          element={
            <ProtectedRoute>
              <AddPost />
            </ProtectedRoute>
          }
        />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Routes>
    </div>
  )
}
