import { useState, useRef } from "react";

export default function YuktiWebsite() {
  const [page, setPage] = useState("home");
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const problemRef = useRef(null);

  const [category, setCategory] = useState("Startup & Innovation");
  const [activity, setActivity] = useState("Studying");
  const [environment, setEnvironment] = useState("College");
  const [interaction, setInteraction] = useState("Human ↔ Human");
  const [object, setObject] = useState("Mobile Phone");
  const [userType, setUserType] = useState("Student");
  const [goal, setGoal] = useState("High Efficiency");
  const [solutions, setSolutions] = useState([]);
  const [loading, setLoading] = useState(false);

  const inputClass =
    "w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-slate-800 outline-none transition focus:border-slate-900 focus:ring-4 focus:ring-slate-100";

  const loginUser = () => {
    setIsLoggedIn(true);
    setPage("dashboard");
  };

  const logoutUser = () => {
    setIsLoggedIn(false);
    setPage("home");
    setSolutions([]);
  };

  const getCategoryInsight = () => {
    switch (category) {
      case "Startup & Innovation":
        return "Focus on MVP validation, user testing, scalability, and market-fit.";
      case "Education":
        return "Focus on learning efficiency, accessibility, engagement, and better academic outcomes.";
      case "Business":
        return "Focus on workflow optimization, automation, customer experience, and profitability.";
      case "Healthcare":
        return "Focus on patient management, tracking, safety, and operational efficiency.";
      case "Transportation":
        return "Focus on tracking, scheduling, route optimization, and live updates.";
      case "Team Management":
        return "Focus on collaboration, communication, task coordination, and productivity.";
      case "Productivity":
        return "Focus on saving time, reducing manual effort, and improving daily efficiency.";
      case "Environment":
        return "Focus on sustainability, waste reduction, resource optimization, and long-term impact.";
      case "Finance":
        return "Focus on budgeting, analytics, financial planning, and decision making.";
      default:
        return "Focus on practical and structured problem solving.";
    }
  };

  const generateSolutions = () => {
    const currentProblem = problemRef.current.value;

    if (!currentProblem.trim()) {
      alert("Please describe your problem first.");
      return;
    }

    const categoryInsight = getCategoryInsight();

    const goalBasedSolutions = {
      "Low Cost": [
        {
          type: "Low Cost Solution",
          title: `Simple ${activity} Support System`,
          description: `Create a low-budget solution for ${userType.toLowerCase()}s facing: "${currentProblem}". Use simple tools like QR forms, tokens, notice boards, WhatsApp groups, or Google Sheets in the ${environment.toLowerCase()} environment. ${categoryInsight}`,
          example:
            "Use QR-based request collection and display token numbers to reduce confusion, waiting time, and manual effort.",
          feasibility: 9,
          impact: 7,
          cost: "Low",
          innovation: "Medium",
        },
        {
          type: "Low Cost Process Fix",
          title: "Manual Workflow Improvement Model",
          description: `Improve the existing process by organizing people, time slots, and resources better without advanced technology. ${categoryInsight}`,
          example:
            "Divide users into time slots, create clear process steps, and use simple tracking sheets.",
          feasibility: 10,
          impact: 7,
          cost: "Very Low",
          innovation: "Medium",
        },
      ],

      "High Efficiency": [
        {
          type: "Efficiency Solution",
          title: "Smart Scheduling and Queue Optimization System",
          description: `Create a system that reduces waiting time and improves speed for ${userType.toLowerCase()}s facing: "${currentProblem}". ${categoryInsight}`,
          example:
            "Use pre-booking slots, digital queue numbers, live status updates, and priority handling.",
          feasibility: 8,
          impact: 9,
          cost: "Medium",
          innovation: "High",
        },
        {
          type: "Automation Solution",
          title: "Automated Request Handling Model",
          description: `Use ${object.toLowerCase()} and ${interaction.toLowerCase()} to automate repetitive steps in the ${environment.toLowerCase()} environment. ${categoryInsight}`,
          example:
            "Automatically collect requests, sort them by urgency, and notify users when their turn is ready.",
          feasibility: 8,
          impact: 9,
          cost: "Medium",
          innovation: "High",
        },
      ],

      "Easy to Implement": [
        {
          type: "Easy Implementation",
          title: "Quick QR-Based Solution",
          description: `Build a simple first version that can be implemented quickly. The goal is fast testing and immediate improvement. ${categoryInsight}`,
          example:
            "QR code form for requests/orders/complaints with a simple confirmation message.",
          feasibility: 10,
          impact: 7,
          cost: "Low",
          innovation: "Medium",
        },
        {
          type: "Basic Web Tool",
          title: "Minimal Web-Based Request System",
          description: `Create a lightweight website where users submit their problem/request and receive a basic response. ${categoryInsight}`,
          example:
            "One-page website with problem input, category selection, and generated action suggestion.",
          feasibility: 9,
          impact: 7,
          cost: "Low",
          innovation: "Medium",
        },
      ],

      "Highly Innovative": [
        {
          type: "AI Innovation Solution",
          title: "AI-Powered Problem Prediction System",
          description: `Create an intelligent system that studies repeated problem patterns and predicts future issues. ${categoryInsight}`,
          example:
            "AI predicts crowding, delays, repeated complaints, or demand patterns and suggests preventive actions.",
          feasibility: 7,
          impact: 9,
          cost: "Medium to High",
          innovation: "Very High",
        },
        {
          type: "Smart Recommendation System",
          title: "Personalized Solution Recommendation Engine",
          description: `Use AEIOU parameters to generate personalized solution paths instead of giving the same solution to everyone. ${categoryInsight}`,
          example:
            "The system studies activity, environment, interaction, object, and user type to recommend the best-fit solution.",
          feasibility: 7,
          impact: 8,
          cost: "Medium",
          innovation: "Very High",
        },
      ],

      "High Impact": [
        {
          type: "High Impact Solution",
          title: "Scalable Organization-Wide System",
          description: `Create a solution that improves the whole system for many users, not just one problem. ${categoryInsight}`,
          example:
            "A complete digital platform with user input, tracking, alerts, analytics, and improvement reports.",
          feasibility: 7,
          impact: 10,
          cost: "Medium to High",
          innovation: "High",
        },
        {
          type: "Community Impact Solution",
          title: "User Feedback Driven Improvement System",
          description: `Create a system where users continuously report problems and the platform ranks the most important issues. ${categoryInsight}`,
          example:
            "Users vote on problems, and the system ranks problems based on urgency, frequency, and impact.",
          feasibility: 8,
          impact: 9,
          cost: "Low to Medium",
          innovation: "High",
        },
      ],
    };

    setLoading(true);

setTimeout(() => {
  setSolutions(goalBasedSolutions[goal]);
  setLoading(false);
}, 2200);
  };

  const Navbar = () => (
    <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-5 text-white">
      <button onClick={() => setPage("home")} className="flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white font-black text-slate-950">
          Y
        </div>
        <div className="text-left">
          <p className="text-xl font-black">Yukti</p>
          <p className="text-xs text-slate-300">Structured Innovation</p>
        </div>
      </button>

      <div className="flex items-center gap-3 text-sm font-semibold">
        <button
          onClick={() => setPage("home")}
          className="hidden rounded-full px-4 py-2 hover:bg-white/10 sm:block"
        >
          Home
        </button>

        <button
          onClick={() => setPage("pricing")}
          className="hidden rounded-full px-4 py-2 hover:bg-white/10 sm:block"
        >
          Pricing
        </button>

        {isLoggedIn ? (
          <>
            <button
              onClick={() => setPage("dashboard")}
              className="rounded-full bg-white px-4 py-2 text-slate-950"
            >
              Dashboard
            </button>
            <button
              onClick={logoutUser}
              className="rounded-full border border-white/20 px-4 py-2"
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <button
              onClick={() => setPage("login")}
              className="rounded-full border border-white/20 px-4 py-2"
            >
              Login
            </button>
            <button
              onClick={() => setPage("signup")}
              className="rounded-full bg-white px-4 py-2 text-slate-950"
            >
              Create Account
            </button>
          </>
        )}
      </div>
    </nav>
  );

  const HomePage = () => (
    <div>
      <Navbar />

      <section className="mx-auto grid max-w-6xl gap-10 px-4 py-12 text-white lg:grid-cols-2 lg:items-center">
        <div>
          <span className="rounded-full bg-white/10 px-4 py-2 text-sm font-semibold text-slate-200">
            AI + Design Thinking + AEIOU
          </span>

          <h1 className="mt-6 text-5xl font-black leading-tight md:text-6xl">
            Turn messy problems into structured solution ideas.
          </h1>

          <p className="mt-6 text-lg leading-relaxed text-slate-300">
            Yukti helps innovators, teams, startups, and organizations generate practical
            solutions using problem input, AEIOU parameters, and goal-based idea generation.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <button
              onClick={() => setPage("signup")}
              className="rounded-2xl bg-white px-6 py-4 font-bold text-slate-950 shadow-xl"
            >
              Start Free
            </button>

            <button
              onClick={() => setPage("dashboard")}
              className="rounded-2xl border border-white/20 px-6 py-4 font-bold text-white"
            >
              Try Demo
            </button>
          </div>
        </div>

        <div className="rounded-3xl border border-white/10 bg-white/10 p-6 shadow-2xl backdrop-blur">
          <div className="rounded-2xl bg-white p-6 text-slate-900">
            <p className="text-sm font-bold text-slate-500">Sample Flow</p>
            <h3 className="mt-2 text-2xl font-black">
              Problem → Category → Parameters → Solutions
            </h3>

            <div className="mt-6 space-y-4">
              <div className="rounded-2xl bg-slate-100 p-4">
                Problem: Startup teams struggle to validate ideas quickly
              </div>
              <div className="rounded-2xl bg-slate-100 p-4">
                Category: Startup & Innovation
              </div>
              <div className="rounded-2xl bg-slate-100 p-4">
                AEIOU: Project Work + Online + Human ↔ System + Laptop
              </div>
              <div className="rounded-2xl bg-slate-950 p-4 text-white">
                Solution: MVP validation dashboard + user feedback engine
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );

  const AuthPage = ({ mode }) => (
    <div>
      <Navbar />

      <div className="mx-auto flex max-w-md px-4 py-12">
        <div className="w-full rounded-3xl bg-white p-8 shadow-2xl">
          <h1 className="text-3xl font-black">
            {mode === "login" ? "Welcome back" : "Create your account"}
          </h1>

          <p className="mt-2 text-slate-500">
            {mode === "login"
              ? "Login to continue to your Yukti dashboard."
              : "Start generating structured solution ideas."}
          </p>

          <div className="mt-8 space-y-4">
            {mode === "signup" && (
              <input className={inputClass} placeholder="Full name" />
            )}
            <input className={inputClass} placeholder="Email address" />
            <input className={inputClass} placeholder="Password" type="password" />

            <button
              onClick={loginUser}
              className="w-full rounded-2xl bg-slate-950 px-5 py-4 font-bold text-white"
            >
              {mode === "login" ? "Login" : "Create Account"}
            </button>
          </div>

          <p className="mt-5 text-center text-sm text-slate-500">
            {mode === "login" ? "New to Yukti?" : "Already have an account?"}{" "}
            <button
              onClick={() => setPage(mode === "login" ? "signup" : "login")}
              className="font-bold text-slate-950 underline"
            >
              {mode === "login" ? "Create account" : "Login"}
            </button>
          </p>

          <p className="mt-5 rounded-2xl bg-amber-50 p-4 text-xs text-amber-800">
            Demo note: This login/signup is frontend-only. Real authentication can be
            added later using Firebase or Supabase.
          </p>
        </div>
      </div>
    </div>
  );

  const PricingPage = () => (
    <div>
      <Navbar />

      <section className="mx-auto max-w-6xl px-4 py-12 text-white">
        <div className="text-center">
          <h1 className="text-5xl font-black">Future Pricing Plans</h1>
          <p className="mx-auto mt-4 max-w-2xl text-slate-300">
            This page is added for startup pitch readiness. Payment integration can be
            added later using Razorpay or Stripe.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {[
            {
              name: "Free",
              price: "₹0",
              features: [
                "Basic idea generation",
                "Limited solution outputs",
                "Student friendly",
              ],
            },
            {
              name: "Pro",
              price: "₹99/mo",
              features: [
                "More solution options",
                "Saved history",
                "Advanced scoring",
              ],
            },
            {
              name: "Campus / Team",
              price: "Custom",
              features: [
                "Team dashboard",
                "Analytics",
                "College/company use",
              ],
            },
          ].map((plan) => (
            <div
              key={plan.name}
              className="rounded-3xl bg-white p-7 text-slate-950 shadow-2xl"
            >
              <h3 className="text-2xl font-black">{plan.name}</h3>
              <p className="mt-3 text-4xl font-black">{plan.price}</p>

              <ul className="mt-6 space-y-3 text-slate-600">
                {plan.features.map((f) => (
                  <li key={f}>✓ {f}</li>
                ))}
              </ul>

              <button className="mt-7 w-full rounded-2xl bg-slate-950 px-5 py-3 font-bold text-white">
                Choose Plan
              </button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );

  const Dashboard = () => (
    <div>
      <Navbar />

      <main className="mx-auto grid max-w-6xl gap-8 px-4 py-8 lg:grid-cols-[1fr_0.95fr]">
        <section className="rounded-3xl bg-white p-6 shadow-2xl md:p-8">
          <div className="mb-6">
            <p className="text-sm font-semibold uppercase tracking-wider text-slate-500">
              Dashboard
            </p>
            <h2 className="text-3xl font-bold">Generate Solution Ideas</h2>
            <p className="mt-2 text-slate-500">
              Enter problem details and choose category + AEIOU parameters.
            </p>
          </div>

          <div className="space-y-6">
            <textarea
              ref={problemRef}
              className="h-40 w-full resize-none rounded-3xl border border-slate-300 bg-white p-5 text-lg text-slate-800 outline-none focus:border-slate-900 focus:ring-4 focus:ring-slate-200"
              placeholder="Example: Startup teams struggle to validate ideas quickly and waste time building features users do not need."
            />

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className={inputClass}
              >
                <option>Startup & Innovation</option>
                <option>Education</option>
                <option>Business</option>
                <option>Healthcare</option>
                <option>Transportation</option>
                <option>Team Management</option>
                <option>Productivity</option>
                <option>Environment</option>
                <option>Finance</option>
              </select>

              <select
                value={activity}
                onChange={(e) => setActivity(e.target.value)}
                className={inputClass}
              >
                <option>Studying</option>
                <option>Traveling</option>
                <option>Communication</option>
                <option>Project Work</option>
                <option>Food Ordering</option>
                <option>Waiting</option>
              </select>

              <select
                value={environment}
                onChange={(e) => setEnvironment(e.target.value)}
                className={inputClass}
              >
                <option>College</option>
                <option>Home</option>
                <option>Office</option>
                <option>Canteen</option>
                <option>Library</option>
                <option>Online</option>
              </select>

              <select
                value={interaction}
                onChange={(e) => setInteraction(e.target.value)}
                className={inputClass}
              >
                <option>Human ↔ Human</option>
                <option>Human ↔ System</option>
                <option>Group Collaboration</option>
                <option>Individual Task</option>
              </select>

              <select
                value={object}
                onChange={(e) => setObject(e.target.value)}
                className={inputClass}
              >
                <option>Mobile Phone</option>
                <option>Laptop</option>
                <option>Internet</option>
                <option>Queue Token</option>
                <option>QR Code</option>
              </select>

              <select
                value={userType}
                onChange={(e) => setUserType(e.target.value)}
                className={inputClass}
              >
                <option>Student</option>
                <option>Teacher</option>
                <option>Employee</option>
                <option>Customer</option>
                <option>Staff</option>
                <option>Manager</option>
                <option>Team</option>
                <option>Innovator</option>
              </select>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {[
                "Low Cost",
                "High Efficiency",
                "Easy to Implement",
                "Highly Innovative",
                "High Impact",
              ].map((item) => (
                <button
                  key={item}
                  onClick={() => setGoal(item)}
                  className={`rounded-2xl border px-4 py-3 font-semibold transition ${
                    goal === item
                      ? "border-slate-950 bg-slate-950 text-white shadow-lg"
                      : "border-slate-200 bg-white text-slate-700 hover:border-slate-950"
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>

            <button
              onClick={generateSolutions}
              className="w-full rounded-3xl bg-slate-950 px-8 py-4 text-lg font-bold text-white shadow-xl transition hover:-translate-y-1 hover:bg-slate-800"
            >
              Generate Solutions
            </button>
          </div>
        </section>

        <aside className="rounded-3xl bg-white p-6 shadow-2xl md:p-8">
          <h2 className="text-3xl font-bold">Generated Ideas</h2>

          {loading ? (
            

<div className="mt-6 flex min-h-[420px] flex-col items-center justify-center rounded-3xl border-2 border-dashed border-slate-200 bg-slate-50 p-8 text-center">
  <div className="mb-6 h-16 w-16 animate-spin rounded-full border-4 border-slate-300 border-t-slate-900"></div>

  <h3 className="text-2xl font-bold">
    Analyzing Problem...
  </h3>

  <p className="mt-3 max-w-sm text-slate-500">
    Evaluating category, AEIOU parameters, and generating intelligent recommendations.
  </p>

  <div className="mt-6 space-y-2 text-sm text-slate-400">
    <p>✔ Understanding problem context</p>
    <p>✔ Matching compatible solution patterns</p>
    <p>✔ Ranking innovative possibilities</p>
  </div>
</div>

) : solutions.length === 0 ? (
            <div className="mt-6 flex min-h-[420px] flex-col items-center justify-center rounded-3xl border-2 border-dashed border-slate-200 bg-slate-50 p-8 text-center">
              <div className="mb-4 rounded-2xl bg-white p-4 text-4xl shadow">
                💡
              </div>
              <h3 className="text-2xl font-bold">Ready to generate ideas</h3>
              <p className="mt-2 text-slate-500">
                Fill the problem, category, and AEIOU parameters, then click Generate
                Solutions.
              </p>
            </div>
          ) : (
            <div className="mt-6 space-y-5">
              {solutions.map((solution, index) => (
                <div
                  key={index}
                  className="rounded-3xl border border-slate-200 bg-slate-50 p-5"
                >
                  <div className="flex items-center gap-2">
  <span className="rounded-full bg-slate-950 px-3 py-1 text-xs font-bold text-white">
    Option {index + 1}
  </span>

  {index === 0 && (
    <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-700">
      Recommended
    </span>
  )}
</div>

                  <h3 className="mt-4 text-xl font-black">{solution.title}</h3>
                  <p className="mt-3 text-sm text-slate-700">
                    {solution.description}
                  </p>
                  <p className="mt-3 text-sm text-slate-700">
                    <b>Practical Example:</b> {solution.example}
                  </p>

                 <div className="mt-5 grid grid-cols-2 gap-3">
  <div className="rounded-2xl bg-white p-3 text-center shadow-sm">
    <p className="text-xs font-bold text-slate-500">Feasibility</p>
    <div className="mt-2 h-2 rounded-full bg-slate-200">
      <div
        className="h-2 rounded-full bg-slate-900"
        style={{ width: `${solution.feasibility * 10}%` }}
      ></div>
    </div>
    <p className="mt-2 text-lg font-black">{solution.feasibility}/10</p>
  </div>

  <div className="rounded-2xl bg-white p-3 text-center shadow-sm">
    <p className="text-xs font-bold text-slate-500">Impact</p>
    <div className="mt-2 h-2 rounded-full bg-slate-200">
      <div
        className="h-2 rounded-full bg-slate-900"
        style={{ width: `${solution.impact * 10}%` }}
      ></div>
    </div>
    <p className="mt-2 text-lg font-black">{solution.impact}/10</p>
  </div>

  <div className="rounded-2xl bg-white p-3 text-center shadow-sm">
    <p className="text-xs font-bold text-slate-500">Cost</p>
    <p className="mt-2 text-lg font-black">{solution.cost}</p>
  </div>

  <div className="rounded-2xl bg-white p-3 text-center shadow-sm">
    <p className="text-xs font-bold text-slate-500">Innovation</p>
    <p className="mt-2 text-lg font-black">{solution.innovation}</p>
  </div>
</div>
                </div>
              ))}
            </div>
          )}
        </aside>
      </main>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-zinc-900">
      {page === "home" && <HomePage />}
      {page === "login" && <AuthPage mode="login" />}
      {page === "signup" && <AuthPage mode="signup" />}
      {page === "pricing" && <PricingPage />}
      {page === "dashboard" && <Dashboard />}
    </div>
  );
}