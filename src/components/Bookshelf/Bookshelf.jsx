import { useState } from "react"

const Bookshelf = () => {
  const [books, setBooks] = useState([
    { title: 'Fourth Wing', author: 'Rebecca Yarros' },
    { title: 'The Lion, the Witch and the Wardrobe', author: 'C.S. Lewis' },
  ])

  const [newBook, setNewBook] = useState({
    title: '',
    author: '',
  })

  function handleInputChange(event){
    const {name, value} = event.target
    setNewBook((prev) => ({...prev, [name]: value}))
  }

  function handleSubmit(event){
    event.preventDefault()
    setBooks((prevBooks) => [...prevBooks, newBook])
    setNewBook({ title: '', author: '' })
  }
  
  return (
    <>
      <div className="bookshelfDiv">
        <div className="formDiv">
          <h3>Add a Book</h3>
          <form onSubmit={handleSubmit}>

            <label>Title: </label>
            <input type="text"  name="title" value={newBook.title} onChange={handleInputChange}/>

            <label>Author: </label>
            <input type="text" name="author" value={newBook.author} onChange={handleInputChange}/>

            <button type="submit">Add Book</button>
          </form>
        </div>
        <div className="bookCardsDiv">
          {
            books.map((book, index) => (
              <div  className="bookCard" key={index}>
                <h3>{book.title}</h3>
                <p>by {book.author}</p>
              </div>
            ))
          }
        </div>
      </div>
    </>
  )
}

export default Bookshelf