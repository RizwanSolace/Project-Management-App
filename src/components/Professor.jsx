import { useState } from "react";
import Student from "./Student";
import {styled} from 'styled-components';


const A=styled.div`
 display: grid;
  grid-template-columns: auto minmax(0, 1fr) auto;
  gap: clamp(1rem, 3vw, 2rem);
  align-items: center;
  padding: clamp(1.25rem, 4vw, 2.5rem);
  border: 1px solid rgba(23, 32, 42, 0.08);
  border-radius: 8px;
  background: rgba(255, 255, 255, 0.78);
  box-shadow: 0 24px 70px rgba(23, 32, 42, 0.1);
`



export default function Professor() {
  const [students, setStudents] = useState([
    // { name: "Rizwan", courses: ["React", "Node.js"] },
    // { name: "Amit", courses: [] }
  ]);
  const [name, setName] = useState("");

  // Add Student Function
  const addStudent = (e) => {
    e.preventDefault();
    if (name.trim() === "") return;
    const newStudent = {
      name: name,
      courses: []
    };

    setStudents([...students, newStudent]);
    setName("");
  };

  const addCourse = (index, course) => {
    if (!course.trim()) return;

    const updatedStudents = [...students];
    updatedStudents[index].courses.push(course);

    setStudents(updatedStudents);
  };

  const totalCourses = students.reduce((sum, student) => sum + student.courses.length, 0);

  return (
    <div className="professor-page">
     <A>
        <div className="professor-avatar" aria-hidden="true">DS</div>
        <div className="professor-intro">
          <p className="eyebrow">Professor</p>
          <h1>Dr. Sharma</h1>
          <p className="subject">Computer Science</p>
        </div>
        <div className="stats-panel">
      
          <div>
            <span>{students.length}</span>
            <p>Students</p>
          </div>
          <div>
            <span>{totalCourses}</span>
            <p>Courses</p>
          </div>
        </div>
      </A>

      <section className="students-section">
        <div className="section-heading">
          <h2>Students</h2>
          <form onSubmit={addStudent}>
            <input
              type="text"
              placeholder="Enter student name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
            <button type="submit">Add Student</button>
          </form>
        </div>
        <div className="student-grid">
          {students.map((student, index) => (
            <Student key={index} student={student} index={index} addCourse={addCourse} />
          ))}
        </div>
      </section>
    </div>
  );
}