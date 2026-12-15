import type { Route } from "./+types/home";
import Navbar from "../components/Navbar";
import { resumes } from "../../constants/index";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "RESU-AI" },
    { name: "description", content: "Smart Feedback for your Dream Job!" },
  ];
}

export default function Home() {
  return <main className="bg-[url('/images/bg-main.svg')] bg-cover">
    <Navbar />
    <section className="main-section">
    <div className="page-heading">
      <h1>Track your Applications and Resume Ratings</h1>
      <h2>Review your Submissions and check AI-powered feedback.</h2>
    </div>
    </section>

    <section>
      {resumes.map((resume) => (
        <div><h1>{resume.jobTitle}</h1></div>
      ))}
    </section>
    
  </main>;
}
