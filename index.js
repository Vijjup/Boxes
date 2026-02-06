const Box = props => {
  //  Write your code here.
  const {className, textContent} = props

  return (
    <div className={`${className} box`}>
      <p className='box-title'>{textContent}</p>
    </div>
  )
}

const element = (
  //  Write your code here.
  <div className='bg-container'>
    <h1 className='title'>Boxes</h1>
    <div className='box-container'>
      <Box textContent='Small' className='small-box' />
      <Box textContent='Medium' className='medium-box' />
      <Box textContent='Large' className='large-box' />
    </div>
  </div>
)

ReactDOM.render(element, document.getElementById('root'))
