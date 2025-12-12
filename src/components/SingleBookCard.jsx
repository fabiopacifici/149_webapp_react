import { Link } from "react-router-dom";

export default function SingleBookCard({book}){

  return (
    <div className="col">
      <div className="card">
        <img src={book.image} alt="" className="card-img-top" />
        <div className="card-body">
          <h3 className="card-title">
            {book.title}
          </h3>
          <p>{book.plot}</p>
          <Link to={`/books/${book.id}`} className="btn btn-primary">
            More Details
          </Link>
        </div>
      </div>
    </div>
  )
}