export default function CreateBookPage() {

  /* 
   "title": "The Last Orchard",
        "image": "https://placehold.co/600x400?text=The+Last+Orchard",
        "author": "Clara Montrose",
        "plot": "A quiet family saga about inheritance, memory, and the apple orchard that binds them together.",
  */


  return (
    <>

      <div className="banner bg-light p-4 mb-5">
        <div className="container d-flex justify-content-between align-items-center">
          <h1 className="display-5">Add Book</h1>

        </div>
      </div>
      <div className="container">

        <form>
          <div class="mb-3">
            <label for="title" class="form-label">Title</label>
            <input
              type="text"
              class="form-control"
              name="title"
              id="title"
              aria-describedby="titleHelper"
              placeholder="Learn kubernetes from scratch"
            />
            <small id="titleHelper" class="form-text text-muted">Add the book's title above</small>
          </div>
          <div class="mb-3">
            <label for="author" class="form-label">Author</label>
            <input
              type="text"
              class="form-control"
              name="author"
              id="author"
              aria-describedby="authorHelper"
              placeholder="jhon doe"
            />
            <small id="authorHelper" class="form-text text-muted">Add the book's author above</small>
          </div>
          <div class="mb-3">
            <label for="image" class="form-label">Choose Image</label>
            <input
              type="file"
              class="form-control"
              name="image"
              id="image"
              placeholder=""
              aria-describedby="imageHelper"
            />
            <div id="imageHelper" class="form-text">Upload the book's image</div>
          </div>
          <div class="mb-3">
            <label for="plot" class="form-label">Plot</label>
            <textarea class="form-control" name="plot" id="plot" rows="5" placeholder="lorem ipsum dolor"></textarea>
          </div>


          <button
            type="submit"
            class="btn btn-primary">
            <i className="bi bi-floppy"></i> Save
          </button>


        </form>

      </div>


    </>


  )
}