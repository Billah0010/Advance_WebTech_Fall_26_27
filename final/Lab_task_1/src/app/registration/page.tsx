import Link from "next/link";
import { MAX_CREDITS, MAX_SEATS, student } from "./data";

export default function HomePage() {
  return (
    <div className="registration-container">
      <h1>AIUB Course Registration System</h1>
      <section className="registration-card" aria-labelledby="student-heading">
        <h2 id="student-heading">Student Information</h2>
        <p><strong>Name:</strong> {student.name}</p>
        <p><strong>ID:</strong> {student.id}</p>
        <h3>Completed courses</h3>
        <ul className="course-chip-list">
          {student.completed.map((course) => (
            <li className="course-chip" key={course}>{course}</li>
          ))}
        </ul>
      </section>

      <section className="registration-card" aria-labelledby="rules-heading">
        <h2 id="rules-heading">Registration Rules</h2>
        <ol className="registration-rules">
          <li><strong>No duplicate:</strong> A course cannot be registered twice.</li>
          <li><strong>Prerequisites:</strong> Every prerequisite must be completed.</li>
          <li><strong>Seat limit:</strong> Courses have a maximum of {MAX_SEATS} students.</li>
          <li><strong>Credit limit:</strong> Register for no more than {MAX_CREDITS} credits.</li>
        </ol>
      </section>

      <Link className="registration-button" href="/registration/register">
        Start registration
      </Link>
    </div>
  );
}
