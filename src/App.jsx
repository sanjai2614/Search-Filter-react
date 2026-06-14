import React, { useState } from 'react'

const App = () => {
  const [input, setInput] = useState('')
  const [selectFruit, setSelectFruit] = useState(null)

  const fruits = [
  { id: 1, name: 'Apple', color: 'red', price: 100 },
  { id: 2, name: 'Orange', color: 'orange', price: 80 },
  { id: 3, name: 'Mango', color: 'yellow', price: 120 },
  { id: 4, name: 'Banana', color: 'yellow', price: 40 },
  { id: 5, name: 'Grapes', color: 'purple', price: 90 },
  { id: 6, name: 'Pineapple', color: 'gold', price: 150 },
  { id: 7, name: 'Watermelon', color: 'green', price: 200 },
  { id: 8, name: 'Papaya', color: 'orange', price: 110 },
  { id: 9, name: 'Guava', color: 'green', price: 70 },
  { id: 10, name: 'Kiwi', color: 'green', price: 180 },
  { id: 11, name: 'Strawberry', color: 'red', price: 250 },
  { id: 12, name: 'Blueberry', color: 'blue', price: 300 },
  { id: 13, name: 'Pomegranate', color: 'red', price: 220 },
  { id: 14, name: 'Dragon Fruit', color: 'pink', price: 350 },
  { id: 15, name: 'Lychee', color: 'white', price: 280 },
  { id: 16, name: 'Pear', color: 'green', price: 95 },
  { id: 17, name: 'Peach', color: 'orange', price: 160 },
  { id: 18, name: 'Cherry', color: 'red', price: 320 },
  { id: 19, name: 'Plum', color: 'purple', price: 140 },
  { id: 20, name: 'Jackfruit', color: 'yellow', price: 500 }
]

  const filteredItem = fruits.filter(item =>
    item.name.toLowerCase().includes(input.toLowerCase())
  )

  const clearSearch = () => {
    setInput('')
    setSelectFruit(null)
  }

  return (
    <div className="min-h-screen flex flex-col justify-center items-center bg-gray-100">
      <h1 className='mb-5 font-semibold text-green-500 text-4xl'>Find Fruits</h1>
      <div className="w-full max-w-md bg-white p-5 rounded-xl shadow-lg">

        <div className='flex'>

          <input
            type="text"
            placeholder="Search Fruits..."
            value={input}
            onChange={(e) => {
              setSelectFruit(null)
              setInput(e.target.value)}}
            className="w-full border border-gray-300 p-3 rounded-l-lg outline-none focus:ring-1 focus:ring-gray-500"
          />
          <button
            className='p-3 bg-red-400 rounded-r-lg'
            onClick={clearSearch}>Clear</button>
        </div>

        <div className="mt-3 space-y-2">
          {input &&
            filteredItem.map(item => (
              <div
                key={item.id}
                onClick={() => setSelectFruit(item)}
                className="p-3 bg-gray-100 rounded-lg cursor-pointer hover:bg-gray-200"
              >
                {item.name}
              </div>
            ))
          }

          {input && filteredItem.length === 0 && (
            <p className="text-red-500">No Fruits Found</p>
          )}
        </div>

        {selectFruit && (
          <div className="mt-5 p-5 bg-gray-100 rounded-xl shadow text-center">
            <h1
              className="text-3xl font-bold text"
              style={{ color: selectFruit.color }}
            >
              {selectFruit.name}
            </h1>

            <p className="text-lg mt-2"
              style={{ color: selectFruit.color }}
            >
              ₹{selectFruit.price}
            </p>

          </div>
        )}
      </div>
    </div>
  )
}

export default App