import { Link } from "react-router-dom"

export default function Footer() {

  const footerMenus = [
    {
      id: 1,
      title: 'Menu',
      links: [
        {
          id: 1,
          text: 'Home',
          link: '/'
        },
        {
          id: 2,
          text: 'Contacts',
          link: '/contacts'
        }
      ]
    },
    {
      id: 2,
      title: 'Legal',
      links: [
        {
          id: 1,
          text: 'Privacy Policy',
          link: '/'
        },
        {
          id: 2,
          text: 'Terms and Conditions',
          link: '/'
        }
      ]
    }
  ]

  return (

    <footer className="py-5 bg-light mt-5">

      <div className="container">
        <div className="row row-cols-1 row-cols-sm-2 row-cols-lg-3">
          <div className="col">
            <h3>Books Reviews App</h3>
            <p>
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Veritatis, dolorem.
            </p>
          </div>
          {
            footerMenus.map(footerMenu =>

              <div className="col" key={footerMenu.id}>
                <h3>{footerMenu.title}</h3>
                <ul className="list-unstyled">
                  {
                    footerMenu?.links.map(item =>
                      <li key={item.id}><Link to={item.link}>{item.text}</Link></li>
                    )}

                </ul>
              </div>


            )}

        </div>
      </div>


    </footer>
  )
}