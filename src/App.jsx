import { BrowserRouter, Routes, Route } from "react-router-dom"
import DefaultLayout from "./layouts/DefaultLayout"
import HomePage from "./pages/HomePage"
import BookPage from "./pages/BookPage"
import ContactsPage from "./pages/ContactsPage"



function App() {

  return (
    <>

      <BrowserRouter>

        <Routes>

          <Route element={<DefaultLayout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/books/:id" element={<BookPage />} />
            <Route path="/contacts" element={<ContactsPage />} />

          </Route>

        </Routes>

      </BrowserRouter>
    </>
  )
}

export default App
