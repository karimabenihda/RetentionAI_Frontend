import Image from "next/image";

export default function Home() {
  return (
    <div className="font-sans text-gray-800 bg-white">
      {/* ---------- Navbar ---------- */}
      <nav className="bg-white border-b border-gray-200 px-12 py-4 flex justify-between items-center fixed w-full z-50">
        <div className=" text-2xl font-bold text-[#0F172A]">
          <a href="/" >
                   <Image
                     src="/images/logo.png"
                     alt="Logo Hybrid-Analyzer"
                     width="150"
                     height="100"
                   />
                 </a>
        </div>
        <ul className="flex space-x-6 text-sm font-medium">
          <li>
            <a href="/auth/login" className="hover:text-[#0F172A]">
              Login
            </a>
          </li>
          <li>
            <a
              href="/auth/register"
              className="bg-[#0F172A] text-white px-4 py-2 rounded-md hover:opacity-90 transition"
            >
              Register
            </a>
          </li>
        </ul>
      </nav>


      {/* ---------- Hero Section ---------- */}
      <section className="min-h-screen flex items-center justify-center px-6 pt-20">
        <div className="max-w-6xl grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-5xl font-bold text-[#0F172A] mb-6">
              Predict Employee Attrition.
              <br />
              Retain Talent with AI.
            </h1>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              RetentionAI is a fullstack HR decision-support platform that combines
              <strong> supervised Machine Learning</strong> and
              <strong> Generative AI</strong> to predict employee churn and generate
              personalized retention strategies automatically.
            </p>
            <div className="flex gap-4">
              <a
                href="/auth/register"
                className="bg-[#0F172A] text-white px-6 py-3 rounded-lg font-semibold hover:opacity-90 transition"
              >
                Get Started
              </a>
              <a
                href="#about"
                className="border border-[#0F172A] text-[#0F172A] px-6 py-3 rounded-lg font-semibold hover:bg-[#0F172A] hover:text-white transition"
              >
                Learn More
              </a>
            </div>
          </div>

    <div className="hidden md:block flex justify-center">
  <div className="relative">
    <div className="absolute -inset-4 bg-[#0F172A]/10 rounded-[40%] blur-2xl"></div>

    <Image
      src="/images/hero-illustration.jpg"
      alt="HR Analytics"
      width={500}
      height={400}
      className="relative rounded-3xl shadow-xl"
    />
  </div>
</div>
        </div>
      </section>

      {/* ---------- About / Context ---------- */}
      <section id="about" className="py-24 bg-gray-50 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-[#0F172A] mb-6">
            Why RetentionAI?
          </h2>
          <p className="text-gray-700 text-lg leading-relaxed">
            HR departments face a major challenge: <strong>anticipating voluntary employee turnover</strong>.
            Most decisions today rely on retrospective analysis, without predictive insights or
            actionable recommendations.
            <br /><br />
            RetentionAI addresses this gap by providing a predictive, explainable,
            and industrial-grade solution that empowers HR teams to act
            <strong> before talent is lost</strong>.
          </p>
        </div>
      </section>

      {/* ---------- Features ---------- */}
      <section id="features" className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-[#0F172A] mb-16">
            Core Features
          </h2>

          <div className="grid md:grid-cols-3 gap-10">
            <div className="bg-white border rounded-xl p-8 shadow-sm hover:shadow-md transition">
              <h3 className="text-xl font-semibold text-[#0F172A] mb-3">
                Attrition Prediction
              </h3>
              <p className="text-gray-600">
                Predict employee churn probability using supervised ML models
                such as Logistic Regression and Random Forest.
              </p>
            </div>

            <div className="bg-white border rounded-xl p-8 shadow-sm hover:shadow-md transition">
              <h3 className="text-xl font-semibold text-[#0F172A] mb-3">
                AI Retention Plans
              </h3>
              <p className="text-gray-600">
                Automatically generate short, concrete, and personalized
                retention actions using Generative AI.
              </p>
            </div>

            <div className="bg-white border rounded-xl p-8 shadow-sm hover:shadow-md transition">
              <h3 className="text-xl font-semibold text-[#0F172A] mb-3">
                Secure & Traceable API
              </h3>
              <p className="text-gray-600">
                JWT-secured FastAPI backend with PostgreSQL persistence
                and full prediction history tracking.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Technologies ---------- */}
      <section id="tech" className="py-24 bg-gray-50 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-[#0F172A] mb-12">
            Technology Stack
          </h2>

          <div className="flex flex-wrap justify-center gap-4">
            {[
              "Python",
              "FastAPI",
              "PostgreSQL",
              "JWT Auth",
              "Machine Learning",
              "Generative AI",
              "Docker",
              "Next.js",
            ].map((tech) => (
              <span
                key={tech}
                className="px-5 py-2 border rounded-full text-sm font-medium text-[#0F172A]"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Testimonials ---------- */}
      <section id="clients" className="py-24 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-[#0F172A] mb-12">
            What HR Teams Say
          </h2>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white border rounded-xl p-6 shadow-sm">
              <p className="italic text-gray-600">
                “RetentionAI allowed us to anticipate resignations and take
                concrete actions before it was too late.”
              </p>
              <p className="mt-4 font-semibold text-[#0F172A]">
                HR Manager – Tech Company
              </p>
            </div>

            <div className="bg-white border rounded-xl p-6 shadow-sm">
              <p className="italic text-gray-600">
                “The combination of ML prediction and AI-generated retention
                plans is a real game changer for HR decision-making.”
              </p>
              <p className="mt-4 font-semibold text-[#0F172A]">
                People Ops Lead
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Footer ---------- */}
      <footer className="bg-[#0F172A] text-white text-center py-6">
        © {new Date().getFullYear()} RetentionAI — Intelligent HR Decision Support
      </footer>
    </div>
  );
}
