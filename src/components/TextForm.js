import React,{useState} from 'react';
import PropTypes from 'prop-types'


export default function TextForm(props) {
    const [text,setText]=useState('');
   // setText(text + 1);
  //  setText("")
 // setText("new text")
 const handleUpClick = () => {
  setText(text.toUpperCase());
 // setText(event.target.value); // Converts text to uppercase on button click
};
const handledownClick = () => {
  setText(text.toLowerCase());
 // setText(event.target.value); // Converts text to uppercase on button click
};

  return (
    <>
<div className='container'>
    <h1>{props.heading}</h1>
  
<div className="mb-3">
  <label  className="form-label">Example textarea</label>
  <textarea className="form-control" id="exampleFormControlTextarea1" rows="8" value={text} onChange={(e) => setText(e.target.value)}></textarea>
</div>
<button className='btn btn-primary mx-2' onClick={handleUpClick}>

Convert to uppercase
</button>
<button className='btn btn-primary mx-2' onClick={handledownClick}>Convert to lowercase</button>
</div>
<div className='container'>
  <h1>Your text summary</h1>
  <p>
    {text.split(" ").length} words  and {text.length} characters
    <br/>
    {0.008*text.split(" ").length} minutes reads
    <h2>Preview</h2>
    <p>{text}</p>

  </p>
</div>
</> 
  )
}
