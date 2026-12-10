
import { useState } from 'react'
import './App.css'

function App() {

  const [color, setcolor] = useState("pink")

  return (
    <>
      <div 
      className='w-full h-screen duration-1800'
      style={{backgroundColor : color}}>

        <div
         className='fixed flex flex-wrap justify-center bottom-12 inset-x-0 px-2 '>

          <div
           className='flex flex-wrap justify-center gap-3 shadow-lg bg-white px-3 py-2 rounded-3xl'>

            <button
            onClick={() => setcolor("red")} 
            className='outline-none px-4 py-1 rounded-full text-white shadow-lg'
            style={{backgroundColor : "red"}}
            >RED</button>

            <button
            onClick={() => setcolor("green")} 
            className='outline-none px-4 py-1 rounded-full text-white shadow-lg'
            style={{backgroundColor : "green"}}
            >GREEN</button>

            <button
            onClick={() => setcolor("blue")} 
            className='outline-none px-4 py-1 rounded-full text-white shadow-lg'
            style={{backgroundColor : "blue"}}
            >BLUE</button>

            <button
            onClick={() => setcolor("purple")}
            className='outline-none px-4 py-1 rounded-full text-white shadow-lg'
            style={{backgroundColor : "purple"}}
            >PURPLE</button>

            <button
            onClick={() => setcolor("black")} 
            className='outline-none px-4 py-1 rounded-full text-white shadow-lg'
            style={{backgroundColor : "black"}}
            >BLACK</button>

            <button
            onClick={() => setcolor("violet")} 
            className='outline-none px-4 py-1 rounded-full text-white shadow-lg'
            style={{backgroundColor : "violet "}}
            >VIOLET</button>

            <button
            onClick={() => setcolor("yellow")} 
            className='outline-none px-4 py-1 rounded-full text-white shadow-lg'
            style={{backgroundColor : "yellow"}}
            >YELLOW</button>

            <button
            onClick={() => setcolor("gray")} 
            className='outline-none px-4 py-1 rounded-full text-white shadow-lg'
            style={{backgroundColor : "gray"}}
            >GRAY</button>

            <button
            onClick={() => setcolor("olive")} 
            className='outline-none px-4 py-1 rounded-full text-white shadow-lg'
            style={{backgroundColor : "olive"}}
            >OLIVE</button>

            <button
            onClick={() => setcolor("lavender")} 
            className='outline-none px-4 py-1 rounded-full text-black shadow-lg'
            style={{backgroundColor : "lavender"}}
            >LAVENDER</button>

            <button
            onClick={() => setcolor("white")} 
            className='outline-none px-4 py-1 rounded-full text-black shadow-lg'
            style={{backgroundColor : "white"}}
            >WHITE</button>

          </div>

        </div>

      </div>
    </>
  )
}

export default App
