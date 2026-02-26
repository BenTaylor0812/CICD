import { servicesData } from '../../data'
import Title from '../Title'
import Service from './Service'

const Services = () => {
  return (
    <section className="section services" id="services">
      <Title title="our services" />

      <div className="section-center services-center">
        {servicesData.map((service) => {
          return <Service service={service} key={service.id} />
        })}
      </div>
    </section>
  )
}
export default Services
