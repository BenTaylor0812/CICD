import logo from '../../images/logo.svg'
import { pagelinks, navIcons } from '../../data'
import NavLink from './NavLink'
import NavIcon from './NavIcon'

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="nav-center">
        <div className="nav-header">
          <img src={logo} className="nav-logo" alt="backroads" />
          <button type="button" className="nav-toggle" id="nav-toggle">
            <i className="fas fa-bars"></i>
          </button>
        </div>

        <ul className="nav-links" id="nav-links">
          {pagelinks.map((link) => {
            return <NavLink link={link} key={link.id} />
          })}
        </ul>

        <ul className="nav-icons">
          {navIcons.map((icon) => {
            return <NavIcon icon={icon} key={icon.id} />
          })}
        </ul>
      </div>
    </nav>
  )
}
export default Navbar
