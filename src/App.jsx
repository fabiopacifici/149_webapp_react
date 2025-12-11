import { BrowserRouter, Routes, Route } from "react-router-dom"
import DefaultLayout from "./layouts/DefaultLayout"
import HomePage from "./pages/HomePage"
import ContactsPage from "./pages/ContactsPage"



function App() {

  return (
    <>

      <BrowserRouter>

        <Routes>

          <Route element={<DefaultLayout />}>
              <Route path="/" element={<HomePage />}></Route>
            <Route path="/contacts" element={<ContactsPage />}></Route>

          </Route>

        </Routes>

      </BrowserRouter>
    </>
  )
}

export default App
