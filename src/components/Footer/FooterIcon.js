const FooterIcon = ({ icon: { href, target, icon_name } }) => {
  return (
    <li>
      <a href={href} target={target} className="footer-icon">
        <i className={`fab ${icon_name}`}></i>
      </a>
    </li>
  )
}
export default FooterIcon
