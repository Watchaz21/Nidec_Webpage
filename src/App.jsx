import React from 'react'

const App = () => {
  const handleClick = () => {
    alert('Button clicked!')
  }
  return (
    <div>
      <div className="bg-gradient-to-r from-blue-500 to-purple-500 h-20 w-full">
        <section className='text-3xl'>
          <button onClick={handleClick} className='bg-white text-black px-4 py-2 rounded-md shadow-md hover:bg-gray-200 transition'>
            leo
          </button>
        </section>
      </div>




    </div>
  )
}

export default App