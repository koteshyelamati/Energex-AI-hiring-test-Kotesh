import React, { useState } from "react"
import { apiBackend } from "../api"

export default function AddPost() {
  const [title, setTitle] = useState("")
  const [content, setContent] = useState("")

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      await apiBackend.post("/posts", { title, content })
      alert("Post created!")
      setTitle("")
      setContent("")
    } catch {
      alert("Failed to create post")
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <h2>Add Post</h2>
      <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Title" />
      <textarea value={content} onChange={(e) => setContent(e.target.value)} placeholder="Content" />
      <button type="submit">Add</button>
    </form>
  )
}
