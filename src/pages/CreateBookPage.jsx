import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function CreateBookPage() {

  const initialFormData = {
    title: "",
    image: "",
    author: "",
    plot: ""
  };

  const navigate = useNavigate();
  const [formData, setFormData] = useState(initialFormData);


/*   const handleImageUpload = (e) => {

    console.log(e);
    console.log(e.target.files[0]);

    setFormData({ ...formData, image: e.target.files[0] });
  } */

  function handleFormSubmit(e) {
    e.preventDefault()
    console.log("Form submitted", formData);

    const formPayload = new FormData();
    formPayload.append("title", formData.title);
    formPayload.append("author", formData.author);
    formPayload.append("plot", formData.plot);
    formPayload.append("image", formData.image);

    axios.post("http://localhost:3000/api/books", formPayload, {
      headers: {
        "Content-Type": "multipart/form-data"
      }
    }).then(respose =>{
      console.log(respose);
      if(respose.status === 201){
        alert("Book created successfully!");
      }
      setFormData(initialFormData);
      navigate("/admin");
      
    }).catch (error =>{
      console.error("There was an error!", error);
    })

  }

  return (
    <>

      <div className="banner bg-light p-4 mb-5">
        <div className="container d-flex justify-content-between align-items-center">
          <h1 className="display-5">Add Book</h1>

        </div>
      </div>
      <div className="container">

        <form onSubmit={handleFormSubmit} encType="multipart/form-data">
          <div className="mb-3">
            <label htmlFor="title" className="form-label">Title</label>
            <input
              type="text"
              className="form-control"
              name="title"
              id="title"
              aria-describedby="titleHelper"
              placeholder="Learn kubernetes from scratch"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            />
            <small id="titleHelper" className="form-text text-muted">Add the book's title above</small>
          </div>
          <div className="mb-3">
            <label htmlFor="author" className="form-label">Author</label>
            <input
              type="text"
              className="form-control"
              name="author"
              id="author"
              aria-describedby="authorHelper"
              placeholder="jhon doe"
              value={formData.author}
              onChange={(e) => setFormData({ ...formData, author: e.target.value })}
            />
            <small id="authorHelper" className="form-text text-muted">Add the book's author above</small>
          </div>
          <div className="mb-3">
            <label htmlFor="image" className="form-label">Choose Image</label>
            <input
              type="file"
              className="form-control"
              name="image"
              id="image"
              placeholder=""
              aria-describedby="imageHelper"
              onChange={(e) => setFormData({ ...formData, image: e.target.files[0] })}
            />
            <div id="imageHelper" className="form-text">Upload the book's image</div>
          </div>
          <div className="mb-3">
            <label htmlFor="plot" className="form-label">Plot</label>
            <textarea
              className="form-control"
              name="plot" id="plot"
              rows="5"
              placeholder="lorem ipsum dolor"
              value={formData.plot}
              onChange={(e) => setFormData({ ...formData, plot: e.target.value })}
            ></textarea>
          </div>


          <button
            type="submit"
            className="btn btn-primary">
            <i className="bi bi-floppy"></i> Save
          </button>


        </form>

      </div>


    </>


  )
}