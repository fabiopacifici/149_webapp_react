import axios from "axios"
import { useEffect, useState } from "react"
import BooksList from "../components/BooksList"

export default function HomePage() {

  const [books, setBooks] = useState([])


  useEffect(() => {

    axios.get('http://localhost:3000/api/books')
      .then(response => {
        console.log(response);
        setBooks(response.data)

      }).catch(err => {
        console.log(err.message);
      })

  }, [])


  return (



    <>
      <div className="p-5 mb-4 bg-light rounded-3">
        <div className="container-fluid py-5">
          <h1 className="display-5 fw-bold">Books Reviews App</h1>
          <p className="col-md-8 fs-4">
            Lorem, ipsum dolor sit amet consectetur adipisicing elit. Temporibus officiis pariatur libero id perspiciatis mollitia at facere tenetur fuga vero et, rerum itaque recusandae quidem officia obcaecati! Laboriosam, nam ullam?
          </p>
          <button className="btn btn-primary btn-lg" type="button">
            Example button
          </button>
        </div>
      </div>

    <BooksList books={books} />

    </>


  )
}