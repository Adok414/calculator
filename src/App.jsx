import { useState } from 'react'
import { evaluate } from 'mathjs'

function App() {
  const [input, setInput] = useState('')

  const handleClick = (value) => {
    setInput((prev) => prev + value)
  }

  const handleClear = () => {
    setInput('')
  }

  const handleEqual = () => {
    try {
      const result = evaluate(input)  
      setInput(result.toString())
    } catch {
      setInput('Error')
    }
  }

  return (
    <div className="flex flex-col items-center justify-center h-screen bg-gray-300">
      <h1 className='pb-5 font-extrabold text-3xl text-blue-950'>Online calculator</h1>
      <div className="bg-white p-6 rounded-lg shadow-lg w-80">
        <div className="mb-4 bg-gray-200 text-right p-4 rounded text-xl font-mono break-all">{input || '0'}</div>
        <div className="grid grid-cols-4 gap-2">
          {['7', '8', '9', '/',                          //массив калькулятор кнопкалары , каждый кнопкага быр button элементы жасалады
            '4', '5', '6', '*',
            '1', '2', '3', '-',
            '0', '.', '=', '+'].map((btn, idx) => (
            <button
              key={idx}
              className="p-4 bg-blue-100 rounded hover:bg-blue-200 text-lg font-semibold"
              onClick={() => {
                if (btn === '=') handleEqual()
                else handleClick(btn)
              }}
            >
              {btn}
            </button>
          ))}
          <button
            className="col-span-4 p-4 bg-red-400 rounded hover:bg-red-500 text-lg font-semibold"
            onClick={handleClear}
          >
            Clear
          </button>
        </div>
      </div>
    </div>
  )
}

export default App
