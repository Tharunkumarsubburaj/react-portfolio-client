// App.tsx
import { Routes, Route } from "react-router-dom";
import About from "./pages/About/About";
import Academics from "./pages/Academic/Academics";
import GetInTouch from "./pages/Contact/GetInTouch";
import Home from "./pages/Home/Home";
import NavBar from "./pages/NavBar/NavBar";
import Projects from "./pages/Projects/Projects";
import Skill from "./pages/Skill/Skill";
import ProjectDetail from "./pages/ProjectDetails/ProjectDetail";
import Dashboard from "./pages/AdminComponents/Dashboard";
import AdminProjects from "./pages/AdminComponents/AdminProjects";
import AdminLayout from "./pages/AdminComponents/AdminLayout";
import Login from "./pages/AdminComponents/Login";

function App() {
  return (
    <div className="text-lightGray selection:bg-brownOrange/80 selection:text-white/90">
      <Routes>
        <Route
          path="/"
          element={
            <>
              <NavBar />
              <Home />
              <About />
              <Skill />
              <Academics />
              <Projects />
              <GetInTouch />
            </>
          }
        />
        <Route path="/projects/:slug" element={<ProjectDetail />} />
        
        <Route path="/admin" element={<Login />} />

        <Route path="/admin" element={<AdminLayout />}>
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="projects" element={<AdminProjects />} />
          <Route path="skills" element={<Dashboard />} />
          <Route path="contact" element={<Dashboard />} />
        </Route>
      </Routes>
    </div>
  );
}

export default App;
