import {useState} from 'react'
export default function Student({ student,index,addCourse }) {
   const [course, setCourse] = useState("");
  const initials = student.name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
    

  const handleAddCourse = () => {
    addCourse(index, course);
    setCourse("");
  };

  return (
    <article className="student-card">
      <div className="student-card__top">
        <div className="student-avatar" aria-hidden="true">{initials}</div>
        <div>
          <h3>{student.name}</h3>
          <p>{student.courses.length} active course{student.courses.length === 1 ? "" : "s"}</p>
        </div>
      </div>

      {/* Add Course Form */}
      <form onSubmit={(e) => { e.preventDefault(); handleAddCourse(); }} style={{ display: 'flex', gap: '0.5rem', marginTop: '1rem' }}>
        <input
          type="text"
          placeholder="Enter course"
          value={course}
          onChange={(e) => setCourse(e.target.value)}
          style={{ flex: 1, padding: '0.4rem', border: '1px solid rgba(23, 32, 42, 0.2)', borderRadius: '4px', fontSize: '0.85rem' }}
        />
        <button type="submit" style={{ padding: '0.4rem 0.8rem', background: '#e76f51', color: 'white', border: 'none', borderRadius: '4px', fontSize: '0.85rem', cursor: 'pointer' }}>Add</button>
      </form>

      {/* Conditional Rendering */}
      {student?.courses?.length > 0 ? (
        <ul className="course-list">
          {student.courses.map((course, index) => (
            <li key={index}>{course}</li>
          ))}
        </ul>
      ) : (
        <p className="empty-state">No courses available</p>
      )}
    </article>
  );
}
