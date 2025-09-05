import { useEffect, useState } from "react"
import { apiCache } from "../api"
import type { Post } from "../types"

export default function PostList() {
  const [posts, setPosts] = useState<Post[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let mounted = true
    apiCache.get<Post[]>("/posts")
      .then((res) => { if (mounted) setPosts(res.data) })
      .catch(() => alert("Failed to load posts"))
      .finally(() => setLoading(false))
    return () => { mounted = false }
  }, [])

  if (loading) return <p>Loading…</p>

  return (
    <div>
      <h2>Posts (via Cache API)</h2>
      {posts.length === 0 ? <p>No posts yet.</p> : posts.map(p => (
        <article key={p.id} style={{ border: "1px solid #ddd", marginBottom: 12, padding: 12 }}>
          <h3>{p.title}</h3>
          <p>{p.content}</p>
        </article>
      ))}
    </div>
  )
}
