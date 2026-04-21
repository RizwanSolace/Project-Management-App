import Noprojects from '../assets/Noprojects.png';
import Button from './Button';
import {useState} from 'react'
export default function NoProjectSelected({onStartAddProject}){
   
    return(
        <div className="mt-24 text-center w-2/3">
            <img src={Noprojects} alt="An empty task list" className="w-16 h-16 object-contain mx-auto"/>
            <h2>No Project Selected</h2>
            <p className="text-stone-400 mb-4">Select a project or start getting with new one</p>
            <p className="mt-8">
                <Button onClick={onStartAddProject}>Create New Project</Button>
            </p>
        </div>
    )
}