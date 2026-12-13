import Link from "next/link";
import { notFound } from "next/navigation";
import { initialCourses, MAX_SEATS, student } from "../../data";

export const instant = false;

type Props = {
  params: Promise<{ code: string }>;
};

export default async function CourseDetailsPage({ params }: Props) {
  const { code } = await params;
  const course = initialCourses.find((item) => item.code.replace(" ", "-") === code);

  if (!course) {
    notFound();
  }

  const missingPrerequisite = course.prereq.find(
    (prerequisite) => !student.completed.includes(prerequisite),
  );

  return (
    <div className="registration-container">
      <article className="registration-card">
        <p className="eyebrow">Course details</p>
        <h1>{course.name}</h1>
        <dl className="course-details">
          <div><dt>Course code</dt><dd>{course.code}</dd></div>
          <div><dt>Credits</dt><dd>{course.credits}</dd></div>
          <div>
            <dt>Prerequisite</dt>
            <dd>{course.prereq.length > 0 ? course.prereq.join(", ") : "None"}</dd>
          </div>
          <div><dt>Enrolled</dt><dd>{course.enrolled}/{MAX_SEATS}</dd></div>
        </dl>
        <h2>Eligibility</h2>
        {missingPrerequisite ? (
          <p className="full">Not eligible: missing {missingPrerequisite}</p>
        ) : (
          <p className="available">Eligible: You can take this course.</p>
        )}
        {course.enrolled >= MAX_SEATS && <p className="full">This course is FULL.</p>}
        <Link className="registration-button secondary" href="/registration/courses">
          Back to courses
        </Link>
      </article>
    </div>
  );
}
