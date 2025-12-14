import { NavLink } from "react-router-dom"
import NavBar from "./NavBar"

export default function Header() {

  const menu = [
    {
      id: 1,
      text: 'Home',
      link: '/'
    },
    {
      id: 2,
      text: 'Contacts',
      link: '/contacts'
    },
    {
      id: 3,
      text: 'Admin',
      link: '/admin'
    }
  ]


  return (
    <header>
     <NavBar menu={menu} />
    </header>
  )
}