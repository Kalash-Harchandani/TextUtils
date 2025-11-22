import React, {useState} from 'react'


export default function TextForm(props) {
  const handleUpClick = ()=>{
    setText(text.toUpperCase());
    props.showAlert("Converted to Uppercase","success");
  }
  const handleLoClick = ()=>{
    setText(text.toLowerCase());
    props.showAlert("Converted to Lowercase","success");
  }
  const handleOnChange = (event) =>{
    setText(event.target.value);
  }
  const handleCeClick = ()=>{
    setText("");
  }
  const[text, setText] = useState("");
  return (
    <>
    <div className="container" style ={{color : props.mode === 'dark' ? 'white' : 'black'}}>
        <h1>{props.heading}</h1>
        <div className="mb-3">
        <input type="text" className="form-control" style ={{backgroundColor : props.mode === 'dark' ? '#0e0a23' : 'white', color : props.mode === 'dark' ? 'white' : 'black', lineHeight: '15'}} id="className=myBox"  value ={text} onChange={handleOnChange} />
        <button className="btn btn-primary my-3" onClick={handleUpClick}>Convert to Uppercase</button>
        <button className="btn btn-primary my-3 mx-2" onClick={handleLoClick}>Convert to Lowercase</button>
        <button className="btn btn-primary my-3 mx-1" onClick={handleCeClick}>Clear Text</button>
        </div>
    </div>
    <div className="container my-2" style ={{color : props.mode === 'dark' ? 'white' : 'black'}}>
      <h2>Your text summary</h2>
      <p>{text.split(" ").length} words and {text.length} characters</p>
      <p>Average reading time : {text.split(" ").length*0.008} minutes</p>
      <h2>Preview</h2>
      <p>{text}</p>
    </div>
    </>
  )
} 

