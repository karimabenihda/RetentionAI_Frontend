import Image from "next/image";

export default function Home() {
  return (
     <div className="font-sans text-gray-800">
      {/* ---------- Navbar ---------- */}
      <nav className="bg-[#0F172A] text-white px-6 py-4 flex justify-between items-center shadow-md fixed w-full z-50">
        <div className="text-2xl font-bold">RetentionAI</div>
        <ul className="flex space-x-6">
          <li><a href="auth/login" className="hover:text-gray-300">Login</a></li>
          <li><a href="auth/register" className="hover:text-gray-300">Register</a></li>
        </ul>
      </nav>

      {/* ---------- Hero Section ---------- */}
      <section className="min-h-screen flex flex-col justify-center items-center bg-gradient-to-b from-[#0F172A] to-[#1E293B] text-white text-center px-4">
        <h1 className="text-4xl md:text-6xl font-bold mb-4">
          RetentionAI
        </h1>
        <p className="text-lg md:text-2xl mb-6 max-w-2xl">
          Predict employee attrition and generate personalized retention plans automatically.  
          Fullstack AI solution for HR decision-making.
        </p>
        <a href="#about" className="bg-[#38BDF8] hover:bg-[#0ea5e9] text-white font-semibold px-6 py-3 rounded-lg transition">
          Learn More
        </a>
      </section>

      {/* ---------- About Section ---------- */}
      <section id="about" className="py-20 px-6 bg-gray-50">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-6">About RetentionAI</h2>
          <p className="text-gray-700 text-lg leading-relaxed">
            RetentionAI est une application fullstack d’aide à la décision RH qui combine machine learning supervisé et intelligence artificielle générative.  
            Elle permet d’identifier les employés à risque de départ en prédisant une probabilité de démission à partir de données RH, puis de générer automatiquement des plans de rétention personnalisés.
          </p>
        </div>
      </section>

      {/* ---------- Features Section ---------- */}
      <section id="features" className="py-20 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-12">Features</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white shadow-lg rounded-lg p-6 hover:scale-105 transition">
              <h3 className="text-xl font-semibold mb-2">Predict Attrition</h3>
              <p>Identify employees at high risk of leaving using supervised Machine Learning models.</p>
            </div>
            <div className="bg-white shadow-lg rounded-lg p-6 hover:scale-105 transition">
              <h3 className="text-xl font-semibold mb-2">Generate Retention Plans</h3>
              <p>Automatically generate personalized retention plans using AI generative tools.</p>
            </div>
            <div className="bg-white shadow-lg rounded-lg p-6 hover:scale-105 transition">
              <h3 className="text-xl font-semibold mb-2">Secure & Scalable</h3>
              <p>Industrialized workflow via JWT-secured API, PostgreSQL persistence, and Docker deployment.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Technologies Section ---------- */}
      <section id="tech" className="py-20 px-6 bg-gray-50">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-12">Technologies Used</h2>
          <div className="flex flex-wrap justify-center gap-6">
            <span className="bg-[#0F172A] text-white px-4 py-2 rounded-lg shadow">Python</span>
            <span className="bg-[#0F172A] text-white px-4 py-2 rounded-lg shadow">FastAPI</span>
            <span className="bg-[#0F172A] text-white px-4 py-2 rounded-lg shadow">PostgreSQL</span>
            <span className="bg-[#0F172A] text-white px-4 py-2 rounded-lg shadow">Docker</span>
            <span className="bg-[#0F172A] text-white px-4 py-2 rounded-lg shadow">Machine Learning</span>
            <span className="bg-[#0F172A] text-white px-4 py-2 rounded-lg shadow">Generative AI</span>
          </div>
        </div>
      </section>

      {/* ---------- Clients Section ---------- */}
      <section id="clients" className="py-20 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-12">What Our Clients Say</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white shadow-lg rounded-lg p-6">
              <p className="italic">"RetentionAI helped us reduce attrition by proactively identifying at-risk employees and implementing effective retention plans."</p>
              <p className="mt-4 font-semibold">— HR Manager, TechCorp</p>
            </div>
            <div className="bg-white shadow-lg rounded-lg p-6">
              <p className="italic">"The predictive insights and actionable plans from RetentionAI transformed our HR strategy."</p>
              <p className="mt-4 font-semibold">— People Operations, FinSolutions</p>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Footer ---------- */}
      <footer className="bg-[#0F172A] text-white text-center py-6">
        &copy; {new Date().getFullYear()} RetentionAI. All rights reserved.
      </footer>
    </div>
  );
}
