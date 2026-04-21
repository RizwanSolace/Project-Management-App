import { useState } from 'react'

export default function NewTask({onAdd}){
    const [enteredvalue,setEnteredvalue]=useState('');
    function handleChange(event){
        setEnteredvalue(event.target.value)
    }

    function handleClick(){
        if(enteredvalue.trim() === ''){
            return;
        }
        onAdd(enteredvalue)
        setEnteredvalue('')
    }
    return(
        <div className="flex items-center gap-4">
            <input type="text" className="w-64 px-2 py-1 rounded-sm bg-stone-200"  onChange={handleChange} value={enteredvalue}/>
            <button onClick={handleClick} className="text-stone-950 hover:text-stone-700">Add task</button>
            </div>
    )
}
