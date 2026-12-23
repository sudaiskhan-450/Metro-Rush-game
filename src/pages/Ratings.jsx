import { useEffect, useState } from 'react'
import { FaStar, FaRegStar, FaPaperPlane } from 'react-icons/fa6'

const STORAGE_KEY = 'metro_rush_reviews_v1'

function Ratings() {
  const [reviews, setReviews] = useState([])
  const [rating, setRating] = useState(0)
  const [hover, setHover] = useState(0)
  const [name, setName] = useState('')
  const [feedback, setFeedback] = useState('')
  const [message, setMessage] = useState('')

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]')
      if (Array.isArray(saved)) setReviews(saved)
    } catch {
      setReviews([])
    }
  }, [])

  const average = reviews.length
    ? reviews.reduce((sum, item) => sum + item.rating, 0) / reviews.length
    : 0

  function submitReview(event) {
    event.preventDefault()
    if (!rating) {
      setMessage('Please select a star rating first.')
      return
    }

    const review = {
      id: Date.now(),
      name: name.trim() || 'Anonymous Runner',
      rating,
      feedback: feedback.trim(),
      date: new Date().toISOString()
    }

    const updated = [review, ...reviews]
    setReviews(updated)
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated))
    setRating(0)
    setName('')
    setFeedback('')
    setMessage('Thank you! Your review has been saved on this device.')
  }

  return (
    <main className="content-page">
      <section className="page-hero">
        <span className="section-kicker">YOUR VOICE MATTERS</span>
        <h1>PLAYER <span>RATINGS</span></h1>
        <p>Played Metro Rush? Tell us what you think.</p>
      </section>

      <section className="rating-summary">
        <div className="rating-average">
          <strong>{average ? average.toFixed(1) : '—'}</strong>
          <div className="rating-stars">
            {[1,2,3,4,5].map(n => (
              <FaStar key={n} className={n <= Math.round(average) ? 'star-filled' : 'star-empty'} />
            ))}
          </div>
          <span>{reviews.length} {reviews.length === 1 ? 'REVIEW' : 'REVIEWS'}</span>
        </div>

        <form className="rating-form" onSubmit={submitReview}>
          <h2>RATE YOUR EXPERIENCE</h2>
          <p>Select a star rating and leave a comment.</p>

          <div className="star-picker" onMouseLeave={() => setHover(0)}>
            {[1,2,3,4,5].map(n => (
              <button
                type="button"
                key={n}
                aria-label={`Rate ${n} stars`}
                onMouseEnter={() => setHover(n)}
                onFocus={() => setHover(n)}
                onClick={() => setRating(n)}
              >
                {n <= (hover || rating) ? <FaStar /> : <FaRegStar />}
              </button>
            ))}
          </div>

          <label htmlFor="review-name">YOUR NAME (OPTIONAL)</label>
          <input id="review-name" value={name} onChange={e => setName(e.target.value)} maxLength={40} placeholder="Your name" />

          <label htmlFor="review-feedback">YOUR FEEDBACK</label>
          <textarea id="review-feedback" value={feedback} onChange={e => setFeedback(e.target.value)} maxLength={500} rows={4} placeholder="What did you enjoy? What can we improve?" />

          <button className="primary-button review-submit" type="submit">
            <FaPaperPlane /> SUBMIT REVIEW
          </button>
          {message && <p className="form-message" role="status">{message}</p>}
          <small>Reviews are currently saved locally in this browser, not shared across devices.</small>
        </form>
      </section>

      <section className="reviews-section">
        <h2>PLAYER FEEDBACK</h2>
        {reviews.length === 0 ? (
          <div className="empty-reviews">No reviews yet. Be the first to rate Metro Rush!</div>
        ) : (
          <div className="reviews-list">
            {reviews.map(item => (
              <article className="review-card" key={item.id}>
                <div className="review-top">
                  <strong>{item.name}</strong>
                  <span>{new Date(item.date).toLocaleDateString()}</span>
                </div>
                <div className="rating-stars">
                  {[1,2,3,4,5].map(n => <FaStar key={n} className={n <= item.rating ? 'star-filled' : 'star-empty'} />)}
                </div>
                {item.feedback && <p>{item.feedback}</p>}
              </article>
            ))}
          </div>
        )}
      </section>
    </main>
  )
}

export default Ratings
