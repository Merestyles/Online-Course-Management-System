import React, { useState, useEffect } from "react";

function App() {
  const [message, setMessage] = useState("");
  const [courses, setCourses] = useState([]);

  // Login
  const login = async () => {
    const response = await fetch("http://localhost:5000/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        email: "student@gmail.com",
        password: "1234"
      })
    });

    const data = await response.json();
    setMessage(data.message);
  };

  // Get courses
  useEffect(() => {
    fetch("http://localhost:5000/courses")
      .then(res => res.json())
      .then(data => setCourses(data));
  }, []);

  // Enroll
  const enroll = async (courseId) => {
    const response = await fetch("http://localhost:5000/enroll", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        userId: 1,
        courseId: courseId
      })
    });

    const data = await response.json();
    alert(data.message);
  };

  return (
    <div>
      <h1>Online Course Management System</h1>

      <button onClick={login}>Login</button>
      <p>{message}</p>

      <h2>Course List</h2>
      {courses.map(course => (
        <div key={course.id}>
          <p>{course.title}</p>
          <button onClick={() => enroll(course.id)}>
            Enroll
          </button>
        </div>
      ))}
    </div>
  );
}

export default App;
