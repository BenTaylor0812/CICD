const Service = ({ service: { title, text, icon_name } }) => {
  return (
    <article className="service">
      <span className="service-icon">
        <i className={`fas ${icon_name} fa-fw`}></i>
      </span>
      <div className="service-info">
        <h4 className="service-title">{title}</h4>
        <p className="service-text">{text}</p>
      </div>
    </article>
  )
}
export default Service
