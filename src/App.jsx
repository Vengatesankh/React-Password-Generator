import React, { useState } from 'react'
import "./App.css"

const App = () => {
  const [length,setLength] = useState(8);
  const [includeUppercase,setIncludeUppercase] = useState(true);
  const [includeLowercase,setIncludeLowercase] = useState(true);
  const [includeNumbers,setIncludeNumbers] = useState(true);
  const [includeSymbols,setIncludeSymbols] = useState(true);
  const [password,setPassword] = useState("")
  const generatePassword = ()=>{
    let charset = "";
    if(includeUppercase) charset+= "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    if(includeLowercase) charset += "abcdefghijklmnopqrstuvwxyz";
    if(includeNumbers) charset += "0123456789";
    if(includeSymbols) charset += "!@#$%^&*()_-+=";
    if (charset.length === 0) {
  setPassword("Select at least one option");
  return;
}
    let generatePassword = "";
    for(let i = 0;i<length; i++){
      const randomIndex = Math.floor(Math.random()*charset.length)
      generatePassword += charset[randomIndex]
    }
    setPassword(generatePassword)
  }
  const copyPasswork = ()=>{
    navigator.clipboard.writeText(password);
    alert("Password Copied")
  }
  return (
    <div className='password-generator'>
      <h2>Strong Password Generator</h2>
      <div className="input-group">
        <label htmlFor="num">Password Length:</label>
        <input type="number" id='num' value={length} onChange={(event)=> setLength(parseInt(event.target.value))}/>
      </div>
      <div className="checkbox">
        <input type="checkbox" id='upper'checked={includeUppercase}
        onChange={(evemt)=>setIncludeUppercase(evemt.target.checked)}/>
        <label htmlFor="upper">Include UpperCase</label>
      </div>
      <div className="checkbox">
        <input type="checkbox" id='lower' checked={includeLowercase} 
        onChange={(event)=>setIncludeLowercase(event.target.checked)}/>
        <label htmlFor="lower">Include LowerCase</label>
      </div>
      <div className="checkbox">
        <input type="checkbox" id='numbers' checked={includeNumbers}
        onChange={(event)=>setIncludeNumbers(event.target.checked)}/>
        <label htmlFor="numbers">Include Numbers</label>
      </div>
      <div className="checkbox">
        <input type="checkbox" id='symbol' checked={includeSymbols}
        onChange={(event)=>setIncludeSymbols(event.target.checked)}/>
        <label htmlFor="symbol">Include Symbol</label>
      </div>
      <button className='generate-btn' onClick={generatePassword}>Generate Password</button>
      <div className="generate-password">
        <input type="text" readOnly value={password}/>
        <button onClick={copyPasswork} className='copy-btn'>Copy</button>
      </div>
    </div>
  )
}

export default App