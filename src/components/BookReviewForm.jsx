export default function BookReviewForm(){


  return (
    <section>
      <div className="container">
        <h3>Leave Your Review</h3>

        <form>

          <div className="mb-3">
            <label htmlFor="name" className="form-label">Name</label>
            <input
              type="text"
              className="form-control"
              name="name"
              id="name"
              aria-describedby="nameHelper"
              placeholder="John doe"
            />
            <small id="nameHelper" className="form-text text-muted">Type Your name to leave your review</small>
          </div>

          <div class="mb-3">
            <label for="rating" class="form-label">Vote</label>
            <select
              class="form-select"
              name="rating"
              id="rating"
            >
              <option value="">1</option>
              <option value="">2</option>
              <option value="">3</option>
              <option value="">4</option>
              <option value="">5</option>

            </select>
          </div>


          <div className="mb-3">
            <label htmlFor="review" className="form-label">Review</label>
            <textarea className="form-control" name="review" id="review" rows="5" placeholder="This book is great"></textarea>
          </div>

          <button type="submit" class="btn btn-dark">
            Submit
          </button>



        </form>

      </div>
    </section>
  )
}