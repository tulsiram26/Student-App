import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState } from "react";

import Layout from "./components/layout/Layout";
import Dashboard from "./pages/Dashboard";
import Students from "./pages/Students";
import Courses from "./pages/Courses";
import Settings from "./pages/Settings";

function App() {
  // 🔥 GLOBAL STATE
  const [students, setStudents] = useState([
    { id: 1, name: "John Doe", age: 20, course: "Computer Science" },
    { id: 2, name: "Emma Thompson", age: 21, course: "IT" },
  ]);

  const [courses, setCourses] = useState([
    {
      id: 1,
      name: "Computer Science",
      dept: "Engineering",
      duration: "4 Years",
    },
  ]);

  const [profile, setProfile] = useState({
    name: "Admin User",
    email: "admin@email.com",
    bio: "Administrator",
  });

  // 🔥 FUNCTIONS

  const addStudent = (student) => {
    setStudents([...students, { ...student, id: Date.now() }]);
  };

  const addCourse = (course) => {
    setCourses([...courses, { ...course, id: Date.now() }]);
  };

  const updateProfile = (data) => {
    setProfile(data);
  };

  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route
            path="/"
            element={<Dashboard students={students} courses={courses} />}
          />

          <Route
            path="/students"
            element={<Students students={students} addStudent={addStudent} />}
          />

          <Route
            path="/courses"
            element={<Courses courses={courses} addCourse={addCourse} />}
          />

          <Route
            path="/settings"
            element={
              <Settings profile={profile} updateProfile={updateProfile} />
            }
          />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}

export default App;
