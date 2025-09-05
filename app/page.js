export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-800 p-6">
      {/* Header */}
      <header className="text-center mb-10">
        <h1 className="text-4xl font-bold mb-2">Anuradha Belgaonkar</h1>
        <p className="text-lg mb-4">
          Backend Developer | Java | Spring Boot | Microservices
        </p>
        <div className="flex justify-center gap-4">
          <a
            href="https://github.com/annubelgaonkar"
            target="_blank"
            rel="noreferrer"
            className="px-4 py-2 border rounded-xl shadow bg-white hover:bg-gray-100"
          >
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/anuradha-belgaonkar"
            target="_blank"
            rel="noreferrer"
            className="px-4 py-2 border rounded-xl shadow bg-white hover:bg-gray-100"
          >
            LinkedIn
          </a>
          <a
            href="https://www.learndaily.in"
            target="_blank"
            rel="noreferrer"
            className="px-4 py-2 border rounded-xl shadow bg-white hover:bg-gray-100"
          >
            Portfolio
          </a>
        </div>
      </header>

      {/* Skills Section */}
      <section className="mb-12">
        <h2 className="text-2xl font-semibold mb-4">Skills</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {[
            "Java",
            "Spring Boot",
            "Microservices",
            "Kafka",
            "Redis",
            "MySQL",
            "PostgreSQL",
            "AWS",
            "JUnit 5",
            "Mockito",
          ].map((skill) => (
            <div
              key={skill}
              className="p-3 bg-white shadow rounded-2xl text-center"
            >
              {skill}
            </div>
          ))}
        </div>
      </section>

      {/* Projects Section */}
     
<section className="mb-12">
  <h2 className="text-2xl font-semibold mb-6">Projects</h2>
  <div className="grid md:grid-cols-2 gap-6">
    
    {/* Project 1 */}
    <div className="p-6 bg-white shadow-xl rounded-2xl">
      <h3 className="text-xl font-bold mb-2">
        Learn Daily – AI-Powered Learning Platform
      </h3>
      <p className="mb-3 text-sm text-gray-600">
        Spring Boot, Microservices, PostgreSQL, OpenAI API
      </p>
      <ul className="list-disc list-inside mb-4 text-sm">
        <li>Developed scalable microservices backend (Auth, Session, LLM).</li>
        <li>Improved API latency by 20%, boosted engagement by 25%.</li>
        <li>Maintained 85%+ unit test coverage (JUnit 5, Mockito).</li>
      </ul>
      <a
        href="https://github.com/annubelgaonkar/QnASessionService"
        target="_blank"
        rel="noreferrer"
        className="px-4 py-2 border rounded-xl shadow bg-white hover:bg-gray-100"
      >
        GitHub Repo
      </a>
    </div>

    {/* Project 2 */}
    <div className="p-6 bg-white shadow-xl rounded-2xl">
      <h3 className="text-xl font-bold mb-2">E-Commerce Backend</h3>
      <p className="mb-3 text-sm text-gray-600">
        Spring Boot, Kafka, Redis, MySQL
      </p>
      <ul className="list-disc list-inside mb-4 text-sm">
        <li>Built microservices (Product, Order, Payment, Auth).</li>
        <li>Reduced latency (500ms → 50ms) with Redis caching.</li>
        <li>Integrated Stripe & Razorpay, tested 100+ transactions.</li>
      </ul>
      <a
        href="https://github.com/annubelgaonkar/ProductServicesDec2024"
        target="_blank"
        rel="noreferrer"
        className="px-4 py-2 border rounded-xl shadow bg-white hover:bg-gray-100"
      >
        GitHub Repo
      </a>
    </div>

    {/* Project 3 */}
    <div className="p-6 bg-white shadow-xl rounded-2xl">
      <h3 className="text-xl font-bold mb-2">GitHub Repo Searcher</h3>
      <p className="mb-3 text-sm text-gray-600">
        React, GitHub API, Axios
      </p>
      <ul className="list-disc list-inside mb-4 text-sm">
        <li>Built a web app to search GitHub repositories by username.</li>
        <li>Integrated GitHub REST API with Axios for data fetching.</li>
        <li>Displayed repo details (name, stars, forks) in a responsive UI.</li>
      </ul>
      <a
        href="https://github.com/annubelgaonkar/GithubRepoSearcher"
        target="_blank"
        rel="noreferrer"
        className="px-4 py-2 border rounded-xl shadow bg-white hover:bg-gray-100"
      >
        GitHub Repo
      </a>
    </div>

    {/* Project 4 */}
    <div className="p-6 bg-white shadow-xl rounded-2xl">
      <h3 className="text-xl font-bold mb-2">Weather Service</h3>
      <p className="mb-3 text-sm text-gray-600">
        Java, Spring Boot, OpenWeather API
      </p>
      <ul className="list-disc list-inside mb-4 text-sm">
        <li>Developed a REST API to fetch real-time weather data.</li>
        <li>Integrated with OpenWeather API for live forecasts.</li>
        <li>Implemented structured error handling and response formatting.</li>
      </ul>
      <a
        href="https://github.com/annubelgaonkar/Weather_service"
        target="_blank"
        rel="noreferrer"
        className="px-4 py-2 border rounded-xl shadow bg-white hover:bg-gray-100"
      >
        GitHub Repo
      </a>
    </div>

  </div>
</section>
         

      {/* Achievements Section */}
      <section className="mb-12">
        <h2 className="text-2xl font-semibold mb-4">Achievements</h2>
        <ul className="list-disc list-inside space-y-2 text-sm">
          <li>Solved 300+ DSA problems on LeetCode & Scaler.</li>
          <li>Top 5% Learner at Scaler Academy.</li>
          <li>Independently built and deployed backend systems.</li>
        </ul>
      </section>

      {/* Education Section */}
      <section>
        <h2 className="text-2xl font-semibold mb-4">Education</h2>
        <ul className="space-y-3 text-sm">
          <li>
            <strong>Scaler Academy</strong> – Software Development & Problem Solving (2024–2025)
          </li>
          <li>
            <strong>BCA</strong>, Bharatesh College of Computer Applications, Belgaum (2011–2014)
          </li>
        </ul>
      </section>
    </div>
  );
}
