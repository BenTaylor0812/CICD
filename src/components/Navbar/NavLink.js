const NavLink = ({ link: { id, href, text } }) => {
  return (
    <li>
      <a href={href} className="nav-link">
        {' '}
        {text}{' '}
      </a>
    </li>
  )
}

export default NavLink
