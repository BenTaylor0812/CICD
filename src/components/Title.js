const Title = ({ title }) => {
  const first_word = title.split(' ')[0]
  const second_word = title.split(' ')[1]

  return (
    <div className="section-title">
      <h2>
        {first_word} <span>{second_word}</span>
      </h2>
    </div>
  )
}
export default Title
