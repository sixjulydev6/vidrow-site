"use client";

import { useState, type FormEvent } from "react";

// the sign-up form: makes an unapproved account through Payload's API
export function SignupForm() {
  const [state, setState] = useState<"idle" | "sending" | "done">("idle");
  const [error, setError] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const password = String(form.get("password") || "");
    if (password !== String(form.get("confirm") || "")) {
      setError("The two passwords don't match.");
      return;
    }
    if (password.length < 8) {
      setError("Use a password of at least 8 characters.");
      return;
    }
    setError("");
    setState("sending");
    try {
      const res = await fetch("/api/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "omit",
        body: JSON.stringify({ name: form.get("name"), email: form.get("email"), password }),
      });
      if (!res.ok) {
        const body = await res.json().catch(() => null);
        const msg = body?.errors?.[0]?.data?.errors?.[0]?.message || body?.errors?.[0]?.message;
        throw new Error(msg || "Something went wrong. Please try again.");
      }
      setState("done");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
      setState("idle");
    }
  }

  if (state === "done") {
    return (
      <p className="cms-signup__done" role="status">
        Thanks, your account has been created. You'll be able to log in once an admin approves it.
      </p>
    );
  }

  return (
    <form className="cms-signup__form" onSubmit={onSubmit} noValidate>
      <label>
        Name
        <input name="name" type="text" autoComplete="name" required />
      </label>
      <label>
        Email
        <input name="email" type="email" autoComplete="email" required />
      </label>
      <label>
        Password
        <input name="password" type="password" autoComplete="new-password" minLength={8} required />
      </label>
      <label>
        Confirm password
        <input name="confirm" type="password" autoComplete="new-password" minLength={8} required />
      </label>
      {error && (
        <p className="cms-signup__error" role="alert">
          {error}
        </p>
      )}
      <button type="submit" disabled={state === "sending"}>
        {state === "sending" ? "Creating account..." : "Create account"}
      </button>
    </form>
  );
}
