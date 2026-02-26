import { navIcons, pagelinks } from '../../data'
import FooterIcon from './FooterIcon'
import FooterLink from './FooterLink'

const Footer = () => {
  return (
    <footer className="section footer">
      <ul className="footer-links">
        {pagelinks.map((link) => {
          return <FooterLink link={link} key={link.id} />
        })}
      </ul>

      <ul className="footer-icons">
        {navIcons.map((icon) => {
          return <FooterIcon icon={icon} key={icon.id} />
        })}
      </ul>

      <p className="copyright">
        copyright &copy; Backroads travel tours company
        <span id="date">{new Date().getFullYear()}</span> all rights reserved
      </p>
    </footer>
  )
}
export default Footer
