import type { Metadata } from "next";
import { SignupForm } from "./SignupForm";

// /admin/signup: anyone can ask for a CMS account here. A page of its own
// (Payload only lets its built-in screens be seen without logging in); the
// account it makes can't log in until an admin approves it.
export const metadata: Metadata = { title: "Create an account | Vidrow CMS", robots: { index: false } };

export default function SignupPage() {
  return (
    <main className="cms-signup">
      <div className="cms-signup__box">
        <h1>Create an account</h1>
        <p className="cms-signup__lead">
          Ask for access to the Vidrow CMS. An admin approves each new account before it can log in.
        </p>
        <SignupForm />
        <p className="cms-signup__alt">
          Already have an account? <a href="/admin/login">Log in</a>
        </p>
      </div>
    </main>
  );
}
