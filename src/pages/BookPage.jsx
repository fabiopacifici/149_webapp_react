import axios from "axios";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import BookReviewList from "../components/BookReviewList";
import BookReviewForm from "../components/BookReviewForm";

export default function BookPage() {

  const { id } = useParams();
  const [book, setBook] = useState(null);



  useEffect(() => {
    axios.get(`http://localhost:3000/api/books/${id}`)
      .then(response => {
        console.log(response);
        setBook(response.data);
      })
      .catch(error => {
        console.error("There was an error fetching the book data!", error);
      });
  }, []);




  return (

    <div>

      <div className="d-flex align-items-center gap-4 p-4">
        <img src={book?.image} alt="" className="" />

        <div className="book_details">
          <h3 className="">
            {book?.title}
          </h3>
          <div><i className="bi bi-person-bounding-box"></i> Author: <strong>{book?.author}</strong></div>

          <p>{book?.plot}</p>
        </div>
      </div>

      <hr />

      <BookReviewForm bookId={id} />

      <hr />

      <BookReviewList reviews={book?.reviews} />

    </div>
  )
}