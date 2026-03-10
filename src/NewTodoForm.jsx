import { useState } from "react"

export function NewTodoForm({ onSubmit }) {
  const [newItem, setNewItem] = useState("")

  function handleSubmit(e) {
    e.preventDefault()
    if (newItem.trim() === "") return
    onSubmit(newItem)
    setNewItem("")
  }

  return (
    <form className="new-item-form" onSubmit={handleSubmit}>
      <div className="form-row">
        <label htmlFor="item">New Item</label>
        <input
          type="text"
          id="item"
          value={newItem}
          onChange={(e) => setNewItem(e.target.value)}
          placeholder="What needs to be done?"
        />
      </div>
      <button className="btn btn-primary" type="submit">
        Add
      </button>
    </form>
  )
}
