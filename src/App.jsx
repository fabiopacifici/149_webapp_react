import { BrowserRouter, Routes, Route } from "react-router-dom"
import DefaultLayout from "./layouts/DefaultLayout"
import AdminLayout from "./layouts/AdminLayout"
import HomePage from "./pages/HomePage"
import BookPage from "./pages/BookPage"
import ContactsPage from "./pages/ContactsPage"

// Admin Routes
import AdminDashboard from "./pages/AdminDashboard"
import CreateBookPage from "./pages/CreateBookPage"

function App() {

  return (
    <>

      <BrowserRouter>

        <Routes>

          <Route element={<DefaultLayout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/books/:id" element={<BookPage />} />
            <Route path="/contacts" element={<ContactsPage />} />
            <Route path="/*" element={<h1>😮Ops! 404 Not Found</h1>} />
          </Route>


          <Route element={<AdminLayout />}>
            <Route path="/admin" element={<AdminDashboard />} />
            <Route path="/admin/books/create" element={<CreateBookPage />} />
            <Route path="/admin/*" element={<h1>😮Admin!!Ops! 404 Not Found</h1>} />

          </Route>

        </Routes>

      </BrowserRouter>
    </>
  )
}

export default App
