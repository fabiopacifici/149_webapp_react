import StarRating from "./StarRating"

export default function BookReviewCard({ review }) {

  return (

    <div className="card p-3 mb-3">
      <strong>{review.name}</strong>
      <p>
        {review.review}
      </p>
      <StarRating rating={review.rating} />

    </div>


  )
}