import Input from './Input'
import {useRef} from 'react'
import Modal from './Modal.jsx'
export default function NewProject({ onAdd,onCancel}){
    const title=useRef();
    const desc=useRef();
    const due=useRef();
    const modal=useRef();

    function handleSave(){
        const enteredtitle=title.current.value;
        const entereddesc=desc.current.value;
        const entereddate=due.current.value
        if(enteredtitle.trim() === '' || entereddesc.trim() === '' || entereddate.trim() === ''){
           modal.current.open();
            return;
        }

        onAdd({
            title:enteredtitle,
            description:entereddesc,
            duedate:entereddate
        });

    }
    return (
        <>
        <Modal ref={modal} caption="Close">
            <h2>Invalid Input</h2>
            <p>Oops ...</p>
            </Modal>
        <div className= "w-[35rem] mt-16"> 
            <menu className="flex items-center justify-end gap-4 my-4">
                <li><button onClick={onCancel} className="text-stone-800 hover:text-stone-950">Cancel</button></li>
                <li><button onClick={handleSave} className="px-6 py-2 rounded-md bg-stone-800 text-stone-50 hover:bg-stone-950">Save</button></li>
            </menu>
             <Input ref={title} label="title"/>
            <Input ref={desc} label="description" textarea/>
             <Input ref={due} label="duedate" type="date"/>
        </div>
        </>
    )
}
