import React from 'react'
import { useState } from 'react';
import './App.css';

function App() {
  const [students, setStudents] = useState([
    { id: 1, name: "Ali" },
    { id: 2, name: "Vali" },
  ]);

  let [newName, setNewName] = useState("")

  function deleteStudent(id) {
    setStudents(students.filter((item) => {
      if (item.id !== id) {
        return item
      }
    }))
  }
  function addItem() {
    setStudents([...students, {id: Date.now() , name: newName}])
  }

  return (
    <div id="quti" className="quti">
      <input id="kirit" className="kirit" type="text" placeholder="text kiritng" onChange={(e) => setNewName(e.target.value)}/>
      <button id="qosh" className="qosh" onClick={addItem}>+</button>
      {
        students.map((student) => (
          <div key={student.id} id={`qator-${student.id}`} className="qator">
            <span className="ism">{student.name}</span>
            <button className="ochir" onClick={() => deleteStudent(student.id)}>o'chirish</button>
          </div>
        ))
      }
    </div>
  )
}

export default App