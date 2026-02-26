const NavIcon = ({ icon: { href, target, icon_name } }) => {
  return (
    <li>
      <a href={href} target={target} rel="noreferrer" className="nav-icon">
        <i className={`fab ${icon_name}`}></i>
      </a>
    </li>
  )
}
export default NavIcon
