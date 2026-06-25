import { useState, useCallback,useEffect,useRef} from 'react'


function App() {
  const [length, setLength] = useState(8);
  const [numAllowed, setNumAllowed] = useState(false);
  const [charAllowed, setCharAllowed] = useState(false);
  const [password, setPassword] = useState("")

  // useRef hook
  const passRef=useRef(null)

  //useCallback is used for memoization, storing the function as long as the dependencies doesn't change
  const passGenerator = useCallback(() => {
    let pass = ""
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"
    if (numAllowed) str += "0123456789"
    if (charAllowed) str += "!#$%&'()*+,-./<=>?@[]^_`{|}~"
    for (let i = 1; i <= length; i++) {
      let char = Math.floor(Math.random() * str.length)
      pass += str.charAt(char);
    }
    setPassword(pass)
  }, [length, numAllowed, charAllowed, setPassword])

  const copyPasswordToClipboard=useCallback(()=>{
    passRef.current?.select()
    passRef.current?.setSelectionRange(0,101)
    window.navigator.clipboard.writeText(password)

  },[password])

  // useEffect is used to run passGenerator if there is any change in the given dependencies
  useEffect(()=>{
    passGenerator()
  },[length,numAllowed,charAllowed,passGenerator])

  return (
    <>
      <div className='  mx-auto shadow-md rounded-2xl px-4 my-8 text-orange-500 bg-gray-800 text-center mt-30 text-4xl py-5 w-[60vw] h-[30vh]'>
        <h1 className='text-white text-center my-3'>Password generator</h1>
        <div
          className='flex shadow rounded-xl overflow-hidden mb-4'>
          <input
            type="text"
            value={password}
            className='outline-none w-full px-3 bg-white text-gray-500 text-2xl py-3 rounded-l-lg'
            placeholder='Password'
            readOnly
            ref={passRef}

          />
          <button
          onClick={copyPasswordToClipboard} className='outline-none bg-blue-700 text-white px-3 py-0.5 shrink-0 text-2xl
          cursor-pointer
          hover:bg-blue-800
          active:bg-blue-900
          active:scale-95
          transition-allduration-150'>copy</button>
        </div>
        <div className='flex text-sm gap-x-5'>
          <div className='flex items-center gap-x-2'>
            <input type="range"
              min={6}
              max={100}
              value={length}
              
              onChange={(e) => { setLength(e.target.value) }}
              className='scale-100 cursor-pointer' />
            <label className='text-lg '>Length: {length}</label>
          </div>
          <div className="flex items-center gap-x-2">
            <input type="checkbox"
              defaultChecked={numAllowed}
              id="numberInput"
              onChange={() => {
                setNumAllowed((prev) => !prev);
              }}
              className='scale-150
              cursor-pointer' />
            <label className='text-lg'>Numbers</label>

          </div>
          <div className="flex items-center gap-x-2">
            <input type="checkbox"
              defaultChecked={charAllowed}
              id="charInput"
              onChange={() => {
                setCharAllowed((prev) => !prev);
              }}
              className='scale-150
              cursor-pointer' />
            <label className='text-lg'>Characters</label>

          </div>
        </div>
      </div>

    </>
  )
}

export default App
