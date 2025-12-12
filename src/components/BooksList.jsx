import SingleBookCard from "./SingleBookCard";

export default function BooksList({books}){

  return (
    <section className="my-4 py-3">
      <div className="container">
        <div className="row row-cols-1 row-cols-sm-2 row-cols-lg-3 g-3">
          {
            books.map(book =>
              <SingleBookCard book={book} key={book.id} />
            )
          }
        </div>
      </div>
    </section>
  )
}