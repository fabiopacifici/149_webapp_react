import axios from "axios";
import { useState } from "react"

export default function BookReviewForm({ bookId }) {

  const initialFormState = {
    name: "",
    rating: "",
    review: ""
  };
  const [formData, setFormData] = useState(initialFormState);

  function handleSubmit(e){
    //e.preventDefault();
    console.log("Form submitted", formData);

    axios.post(`http://localhost:3000/api/books/${bookId}/reviews`, formData)
      .then((response) => {
        console.log("Review submitted successfully", response.data);
        setFormData(initialFormState); // Reset form after submission
      })
      .catch((error) => {
        console.error("Error submitting review", error);
      });

  }



  return (
    <section>
      <div className="container">
        <h3>Leave Your Review</h3>

        <form onSubmit={handleSubmit}>

          <div className="mb-3">
            <label htmlFor="name" className="form-label">Name</label>
            <input
              type="text"
              className="form-control"
              name="name"
              id="name"
              aria-describedby="nameHelper"
              placeholder="John doe"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            />
            <small id="nameHelper" className="form-text text-muted">Type Your name to leave your review</small>
          </div>

          <div className="mb-3">
            <label htmlFor="rating" className="form-label">Vote</label>
            <select
              className="form-select"
              name="rating"
              id="rating"
              value={formData.rating}
              onChange={(e) => setFormData({ ...formData, rating: e.target.value })}
            >
              <option value="1">1</option>
              <option value="2">2</option>
              <option value="3">3</option>
              <option value="4">4</option>
              <option value="5">5</option>

            </select>
          </div>


          <div className="mb-3">
            <label htmlFor="review" className="form-label">Review</label>
            <textarea 
            className="form-control" 
            name="review" 
            id="review" 
            rows="5" 
            placeholder="This book is great"
            value={formData.review}
            onChange={(e) => setFormData({ ...formData, review: e.target.value })}
            ></textarea>
          </div>

          <button type="submit" className="btn btn-dark">
            Submit
          </button>



        </form>

      </div>
    </section>
  )
}