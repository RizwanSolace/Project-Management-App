
import './App.css';
import React,{useState} from 'react';
import ProjectSidebar from './components/ProjectSidebar';
import NewProject from './components/NewProject';
import NoProjectSelected from './components/NoProjectSelected';
import SelectedProject from './components/SelectedProject';


function App() {
   const [projectState,setprojectState]=useState({
          selectedproject:undefined,
          projects:[],
          tasks:[]
      })
      function handleCancelProject(){
        setprojectState((prevstate)=>{
               return{
                ...prevstate,
                selectedproject:undefined,
               };
      })
      }
      function handleDeleteProject(){
        setprojectState((prevstate)=>{
               return{
                ...prevstate,
                selectedproject:undefined,
                projects:prevstate.projects.filter((project)=>project.id !== prevstate.selectedproject),
                tasks:prevstate.tasks.filter((task)=>task.projectId !== prevstate.selectedproject)
               };
      })
      }
      function handleSelectProject(id){
        setprojectState((prevstate)=>{
               return{
                ...prevstate,
                selectedproject:id,
               };
      })
      }
      function handleStartProject(){
       setprojectState(
          
              prevState=>{
                return{
                  ...prevState,
                  selectedproject:null
                }
              }
          
       )   
      }
      function handleAddTask(text){
       setprojectState(
          
              prevState=>{
               const taskId=Math.random();
               const newTask={
                text:text,
                projectId:prevState.selectedproject,
                id:taskId

               } 
                return{
                  ...prevState,
                  tasks:[newTask,...prevState.tasks]
                }
              }
          
       )   
      }
      function handleDeleteTask(id){
        setprojectState((prevState)=>{
          return{
            ...prevState,
            tasks:prevState.tasks.filter((task)=>task.id !== id)
          };
        })
      }
      function handleaddProject(projectdata){
          setprojectState(prevState=>{
            const projectid=Math.random()
            const newproject={
              ...projectdata,
              id:projectid
            };
            return{
              ...prevState,
              selectedproject:undefined,
              projects:[...prevState.projects,newproject]
            }

            
          })
      }
      const selectedproject=projectState.projects.find(project=>project.id===projectState.selectedproject)
      const selectedTasks=projectState.tasks.filter((task)=>task.projectId === projectState.selectedproject)
      let content=<SelectedProject project={selectedproject} onDelete={handleDeleteProject} onAddtask={handleAddTask} onDeleteTask={handleDeleteTask} tasks={selectedTasks}/>
      if(projectState.selectedproject===null){
        content=<NewProject onAdd={handleaddProject} onCancel={ handleCancelProject}/>
      } else if(projectState.selectedproject===undefined){
       content=<NoProjectSelected onStartAddProject={handleStartProject}/>
      }   
  return (
    <main className="h-screen my-8 flex gap-8">
      <ProjectSidebar onStartAddProject={handleStartProject} projects={projectState.projects} onSelectProject={handleSelectProject} Selectedprojectid={projectState.selectedproject}/>
      {content}
    </main>
  );
}

export default App;
