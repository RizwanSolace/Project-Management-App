
// import './App.css';
// import Navbar from './components/Navbar';
// let name="Harry"
import Tailwind from './components/tailwind'


// function App() {
//   return (
//   //   <>
//   //  <div classnameName='blank'>How are you</div>
//   //  <nav>
//   //   <li>Home</li>
//   //   <li>About</li>
//   //   <li>Contact</li>
//   //  </nav>
//   //  <h1>Hello {name}</h1>
//   //  </>
//  <>
//   {/* <Navbar title="Rizwan" Drpdown="Learning"/>  */}
//  <Navbar/>


// </>
//   );
// }

// export default App;

import './App.css';
import Input from './components/Input';
import Navbar from './components/Navbar';
// import TextForm from './components/TextForm';// Import Navbar component
// import React,{ useState } from 'react';
import React,{useState} from 'react';
import Professor from './components/Professor';
import ProjectSidebar from './components/ProjectSidebar';
import NewProject from './components/NewProject';
import NoProjectSelected from './components/NoProjectSelected';
import SelectedProject from './components/SelectedProject';


function App() {
  // const[mode,setmode]=useState('light'); 
  // const toggleMode=()=>{
  //   if(mode==='light'){
  //     setmode('dark');
  //     // document.body.style.backgroundColor='#042743';
  //   }else{
  //     setmode('light');
  //     // document.body.style.backgroundColor='white';
  //   }
    // console.log("Toggle Mode Called",mode);
  // State to manage dark mode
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
      console.log(projectState);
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
      {/* <NewProject/> */}
      {content}
      {/* <NoProjectSelected onStartAddProject={handleStartProject}/> */}
      </main>
    // <div className={`app-shell ${mode === 'dark' ? 'app-shell--dark' : ''}`}>
      // {/* Don't pass props so default values will be used */}
      // {/* <Navbar title="Hii" mode={mode} toggleMode={toggleMode}/>  
      // <div className="container">
      
           
    
      // <TextForm heading="This is the text"/>
      // </div> */}
      // {/* <Navbar title="Student Dashboard" mode={mode} toggleMode={toggleMode} />
      // <Tailwind/> */}
      // {/* <h1>Student Dashboard</h1> */}
      // {/* <Professor/> */}
      

    // </div>
  );
}

export default App;
