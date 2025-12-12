import BookReviewCard from "./BookReviewCard";

export default function BookReviewList({reviews}){


  return (
    <section id="reviewsList">
      <div className="container">
        <h3 className="mb-4">Reviews</h3>


        { reviews && reviews.map(review =>

          <BookReviewCard review={review} key={review.id} />

        )}

      </div>
    </section>
  )
}