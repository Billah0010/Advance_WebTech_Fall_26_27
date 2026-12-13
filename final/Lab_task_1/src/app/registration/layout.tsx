
import Link from "next/link";
import type { ReactNode } from "react";

export default function RegistrationLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <div className="registration-layout">
      <nav className="registration-nav" aria-label="Registration navigation">
        <h2>AIUB Course Registration</h2>

        <div className="registration-nav-links">
          <Link href="/registration">Home</Link>
          <Link href="/registration/courses">Courses</Link>
          <Link href="/registration/courses/CSC-2106">Course details</Link>
          <Link href="/registration/register">Register</Link>
        </div>
      </nav>

      <main className="registration-main">{children}</main>
    </div>
  );
}
