import { useState, useEffect, useCallback, useRef } from "react"

function App() {

  const [length, setLength] = useState(10)
  const [number, setnumber] = useState(false)
  const [character, setCharacters] = useState(false)
  const [password, setPassword] = useState("")
  const passwordGenerator = useCallback(() => {
    let charset = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"
    let pass = ""
      if(number){
        charset += "0123456789"
      }
      if(character){
        charset += "!@#$%^&*()_+-=[]{}|;:,.<>?"
      }
      for(let i = 0; i < length; i++){
        pass += charset.charAt(Math.floor(Math.random() * charset.length))
      }
      setPassword(pass)

  }, [length,number,character])

useEffect(() => {
  passwordGenerator() 
}, [passwordGenerator, length, number, character])
  


  return (
    <div className="bg-gray-100 min-h-screen flex items-center justify-center bg-black">
      <div className="w-full max-w-md mx-auto shadow-md rounded-lg px-4 my-8 text-orange-500 bg-gray-700">
      <div className="text-xl font-bold text-white text-center py-2">
        Password Generator
      </div>
      <div className="flex shadow rounded-lg overflow-hidden mb-4">
        <input 
        className="outline-none w-full py-4 px-3 h-10"
        type="text" 
        name="" 
        id=""
        value={password}
        placeholder="password" 
        />
        <button
        className="bg-blue-700 text-white w-20"
        onClick={() => {
          navigator.clipboard.writeText(password)
          alert("password copied to clipboard")
        }}
        >
          copy
        </button>
      </div>
      <div className="gap-2 flex">
        <input 
        type="range" 
        max={50}
        min={5}
        value={length}
        className='cursor-pointer'
        onChange={(e) => {setLength(e.target.value)}}
        readOnly
        />
        <label>
          Length: {length}
        </label>
        <input 
        type="checkbox" 
        name="" 
        id=""
        checked={number}
        onChange={() => {setnumber((prev)=> !prev)}} 
        />
        <label>
          Number
        </label>
        <input 
        type="checkbox" 
        name="" 
        id=""
        checked={character}
        onChange={() => {setCharacters((prev)=> !prev)}} 
        />
        <label>
          characters
        </label>
      </div>
    </div>

    </div>
  )
}

export default App
