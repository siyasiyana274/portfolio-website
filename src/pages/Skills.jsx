import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaNodeJs
} from "react-icons/fa"

import {
  SiSupabase
} from "react-icons/si"

function Skills() {

  return (

    <section className="page">

      <h2>Skills</h2>

      <div className="skills-container">

        <div className="skill">

          <FaHtml5 className="skill-icon" />

          <h3>HTML</h3>

        </div>

        <div className="skill">

          <FaCss3Alt className="skill-icon" />

          <h3>CSS</h3>

        </div>

        <div className="skill">

          <FaJs className="skill-icon" />

          <h3>JavaScript</h3>

        </div>

        <div className="skill">

          <FaReact className="skill-icon" />

          <h3>React</h3>

        </div>

        <div className="skill">

          <SiSupabase className="skill-icon" />

          <h3>Supabase</h3>

        </div>

        <div className="skill">

          <FaNodeJs className="skill-icon" />

          <h3>Node.js</h3>

        </div>

      </div>

    </section>

  )
}

export default Skills