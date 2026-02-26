import { ToursData } from '../../data'
import Tour from './Tour'
import Title from '../Title'

const Tours = () => {
  return (
    <section className="section" id="tours">
      <Title title="featured tours" />

      <div className="section-center featured-center">
        {ToursData.map((tour) => {
          return <Tour key={tour.id} tour={tour} />
        })}
      </div>
    </section>
  )
}
export default Tours
