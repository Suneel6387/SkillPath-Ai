function HeroSection() {
  return (
    <section
      style={{
        textAlign: "center",
        padding: "80px 20px",
        background: "#f4f4f4",
      }}
    >
      <h1>Welcome to SkillPath AI</h1>

      <p>
        Learn Web Development, React, JavaScript and AI with practical projects.
      </p>

      <button
        style={{
          padding: "10px 20px",
          background: "#2563eb",
          color: "white",
          border: "none",
          cursor: "pointer",
          borderRadius: "5px",
        }}
      >
        Get Started
      </button>
    </section>
  );
}

export default HeroSection;