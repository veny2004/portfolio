import "./App.css";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import photo from "./assets/photo.jpg";

function App() {
  return (
    <div>

    <img src={photo} alt="Profile" />

      <h1>ELAVENY SIVANESAN</h1>

      <h2>HNDIT Student | FULL STACK DEVELOPER</h2>


      <About />

      <Skills />

      <Projects />

      <Contact />


    </div>
  );
}

export default App;
