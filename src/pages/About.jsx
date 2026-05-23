function About() {
  return (
    <div style={{
      padding: "60px 20px",
      background: "linear-gradient(to bottom, #1e293b)",
      minHeight: "100vh",
      fontFamily: "Arial"
    }}>

      {/* TITLE */}
      <h1 style={{
        textAlign: "center",
        fontSize: "42px",
        fontWeight: "bold",
        color: "#38bdf8"
      }}>
        About Me
      </h1>

      <div style={{
        width: "80px",
        height: "4px",
        background: "#6366f1",
        margin: "15px auto",
        borderRadius: "10px"
      }} />

      <p style={{
        textAlign: "center",
        color: "white",
        marginBottom: "60px",
        maxWidth: "600px",
        marginLeft: "auto",
        marginRight: "auto"
      }}>
        Motivated Web Developer passionate about building modern,
        clean and user-friendly web applications.
      </p>

      {/* GRID CARDS */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
        gap: "25px",
        maxWidth: "1100px",
        margin: "auto",
        color: "black"
      }}>

        {/* CARD 1 */}
        <div style={cardStyle}>
          <h2>🏅 Scout Achievements</h2>
          <p style={yearStyle}>2018 - 2025</p>
          <ul>
            <li>Senior Scout - Prime Minister Award</li>
            <li>National Jamboree Participation</li>
            <li>Leadership training camps</li>
          </ul>
        </div>

        {/* CARD 2 */}
        <div style={cardStyle}>
          <h2>🌱 Environmental Activities</h2>
          <p style={yearStyle}>2018 - 2024</p>
          <ul>
            <li>Tree plantation drives</li>
            <li>Plastic awareness campaigns</li>
            <li>Environmental protection programs</li>
          </ul>
        </div>

        {/* CARD 3 */}
        <div style={cardStyle}>
          <h2>🎭 Arts & Cultural Activities</h2>
          <p style={yearStyle}>2018 - 2025</p>
          <ul>
            <li>Dance, violin, piano performances</li>
            <li>Stage shows & competitions</li>
            <li>Tamil cultural events</li>
          </ul>
        </div>

      </div>
    </div>
  );
}

/* CARD STYLE */
const cardStyle = {
  background: "white",
  padding: "25px",
  borderRadius: "16px",
  boxShadow: "0 10px 25px rgba(0,0,0,0.08)",
  transition: "0.3s",
  border: "1px solid #c9c1c1"
};

const yearStyle = {
  color: "#6366f1",
  fontWeight: "bold"
};

export default About;