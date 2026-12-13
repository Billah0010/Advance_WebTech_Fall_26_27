"use client";

import { useState } from "react";
import {
  initialCourses,
  MAX_CREDITS,
  MAX_SEATS,
  student,
  type Course,
} from "../data";

type Message = {
  text: string;
  type: "success" | "error";
};

function CourseRow({
  course,
  onTake,
}: {
  course: Course;
  onTake: (code: string) => void;
}) {
  return (
    <tr>
      <td>{course.code}</td>
      <td>{course.name}</td>
      <td>{course.credits}</td>
      <td>{course.prereq.length > 0 ? course.prereq.join(", ") : "None"}</td>
      <td>{course.enrolled}/{MAX_SEATS}</td>
      <td>
        {course.enrolled >= MAX_SEATS ? (
          <span className="full">FULL</span>
        ) : (
          <span className="available">{MAX_SEATS - course.enrolled} seats left</span>
        )}
      </td>
      <td>
        <button type="button" onClick={() => onTake(course.code)}>
          Take
        </button>
      </td>
    </tr>
  );
}

function RegisteredList({
  registered,
  onDrop,
}: {
  registered: Course[];
  onDrop: (code: string) => void;
}) {
  return (
    <div>
      <h2>Registered Courses</h2>
      {registered.length === 0 ? (
        <p>No courses registered yet.</p>
      ) : (
        registered.map((course) => (
          <div className="registered-item" key={course.code}>
            <span>{course.code} - {course.name} ({course.credits} cr)</span>
            <button type="button" onClick={() => onDrop(course.code)}>
              Drop
            </button>
          </div>
        ))
      )}
    </div>
  );
}

export default function RegisterPage() {
  const [courses, setCourses] = useState<Course[]>(initialCourses);
  const [registered, setRegistered] = useState<Course[]>([]);
  const [message, setMessage] = useState<Message | null>(null);

  const totalCredits = registered.reduce((sum, course) => sum + course.credits, 0);

  const handleTake = (code: string) => {
    const course = courses.find((item) => item.code === code);
    if (!course) {
      setMessage({ text: "Course not found.", type: "error" });
      return;
    }

    if (registered.some((item) => item.code === code)) {
      setMessage({ text: `You have already taken ${course.code}.`, type: "error" });
      return;
    }

    const missingPrerequisite = course.prereq.find(
      (prerequisite) => !student.completed.includes(prerequisite),
    );
    if (missingPrerequisite) {
      setMessage({
        text: `Cannot take ${course.code}. Prerequisite not completed: ${missingPrerequisite}.`,
        type: "error",
      });
      return;
    }

    if (course.enrolled >= MAX_SEATS) {
      setMessage({
        text: `${course.code} is FULL (${course.enrolled}/${MAX_SEATS}).`,
        type: "error",
      });
      return;
    }

    if (totalCredits + course.credits > MAX_CREDITS) {
      setMessage({
        text: `Cannot take ${course.code}. Credit limit is ${MAX_CREDITS} (you have ${totalCredits} cr).`,
        type: "error",
      });
      return;
    }

    setRegistered((current) => [...current, course]);
    setCourses((current) =>
      current.map((item) =>
        item.code === code ? { ...item, enrolled: item.enrolled + 1 } : item,
      ),
    );
    setMessage({ text: `${course.code} registered successfully.`, type: "success" });
  };

  const handleDrop = (code: string) => {
    const course = registered.find((item) => item.code === code);
    if (!course) {
      setMessage({ text: "This course is not registered.", type: "error" });
      return;
    }

    setRegistered((current) => current.filter((item) => item.code !== code));
    setCourses((current) =>
      current.map((item) =>
        item.code === code ? { ...item, enrolled: item.enrolled - 1 } : item,
      ),
    );
    setMessage({ text: `${course.code} dropped successfully.`, type: "success" });
  };

  return (
    <div className="registration-container">
      <h1>Course Registration</h1>
      <p className="registration-intro">
        Student: <strong>{student.name}</strong> · ID: {student.id}
      </p>

      {message && (
        <div
          className={message.type === "success" ? "success-message" : "error-message"}
          role="status"
          aria-live="polite"
        >
          {message.text}
        </div>
      )}

      <h2>Available Courses</h2>
      <div className="registration-table-wrap">
        <table className="registration-table">
          <thead>
            <tr>
              <th>Code</th>
              <th>Course Name</th>
              <th>Credits</th>
              <th>Prerequisite</th>
              <th>Seats</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {courses.map((course) => (
              <CourseRow key={course.code} course={course} onTake={handleTake} />
            ))}
          </tbody>
        </table>
      </div>

      <section className="registration-card">
        <RegisteredList registered={registered} onDrop={handleDrop} />
        <h3 className="total-credits">Total credits: {totalCredits} / {MAX_CREDITS}</h3>
      </section>
    </div>
  );
}
