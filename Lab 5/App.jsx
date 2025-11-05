import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'




function Moviesbutton({ type = 'button', children }) {
  return (
    <button type={type} style={{ background: 'orange', color: 'white', padding: '6px 12px', border: 'none', borderRadius: 4 }}>
      {children ?? 'Add Movie'}
    </button>
  )
}
function App() {
  const [movieList, setMovieList] = useState(["Interstellar", "Whiplash", "The Social Network", "La La Land", "Good Will Hunting", "A Beautiful Mind", "Amadeus", "The Imitation Game"])
  const [movieName, setMovieName] = useState('')
  const [review, setReview] = useState('')
  const [rating, setRating] = useState(0)

  const handleSubmit = (e) => {
    e.preventDefault()
    const title = movieName.trim()
    if (!title) return


    setMovieList(prev => [...prev, title])

 
    setMovieName('')
    setReview('')
    setRating(0)
  }

  return (
    <>
      <ul>
        {movieList.map((movie, idx) => (
          <li>
            <strong>{movie}</strong>
          </li>
        ))}
      </ul>

      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="MovieName">Movie Name</label>
          <input
            type="text"
            id="MovieName"
            value={movieName}
            onChange={(e) => setMovieName(e.target.value)}
          />
        </div>

        <div>
          <label htmlFor="Review">Review</label>
          <input
            type="text"
            id="Review"
            value={review}
            onChange={(e) => setReview(e.target.value)}
          />
        </div>

        <div>
          <label>Rating</label>
          {[1,2,3,4,5].map(num => (
            <span key={num} style={{ fontSize: "20px", cursor: "pointer" }}>
              <input
                type="radio"
                id={`star${num}`}
                name="rating"
                value={num}
                checked={rating === num}
                onChange={() => setRating(num)}
                style={{ display: "none" }}
              />
              <label htmlFor={`star${num}`}>
                {rating >= num ? "⭐" : "☆"}
              </label>
            </span>
          ))}
        </div>

        <div style={{ marginTop: 8 }}>
          <Moviesbutton type="submit">Submit movie</Moviesbutton>
        </div>
      </form>
    </>
  )
}

export default App
