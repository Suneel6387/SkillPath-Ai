import Footer from "../components/layout/Footer";

function AboutPage() {
  return (
    <>
      <div style={{ padding: "40px", textAlign: "center" }}>
        <h1>About SkillPath AI</h1>

        <p>
          SkillPath AI is a learning platform designed to help students
          improve their web development and programming skills.
        </p>

        <h2>Key Features</h2>

        <ul style={{ listStyle: "none", padding: 0 }}>
          <li>✔ Learn React</li>
          <li>✔ Learn JavaScript</li>
          <li>✔ Build Real Projects</li>
          <li>✔ AI-based Learning Support</li>
        </ul>
      </div>

      <Footer />
    </>
  );
}

export default AboutPage;