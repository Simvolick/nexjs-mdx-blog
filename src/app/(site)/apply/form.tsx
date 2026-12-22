"use client";

import { useEffect, useRef, useState } from "react";
import { BOOKING, INSTAGRAM_DM } from "@/content/site";

const GOALS = ["A free call and a strategy for my ads", "To start working with you"];
const blank = { goal: GOALS[0], name: "", email: "", store: "", spend: "", problem: "", website: "" };
type Stage = "contact" | "business" | "sending" | "saved" | "unsaved";

export function ApplyForm({ start }: { start: boolean }) {
  const [stage, setStage] = useState<Stage>("contact");
  const [answers, setAnswers] = useState({ ...blank, goal: GOALS[start ? 1 : 0] });
  const [problem, setProblem] = useState("");
  const [copied, setCopied] = useState(false);
  const heading = useRef<HTMLHeadingElement>(null);
  const moved = useRef(false);

  // Move focus with the step, so keyboard and screen reader users follow it.
  useEffect(() => {
    if (moved.current && stage !== "sending") heading.current?.focus();
  }, [stage]);

  const go = (next: Stage) => { moved.current = true; setStage(next); };
  const field = (name: keyof typeof blank) => ({
    name,
    value: answers[name],
    onChange: (event: { target: { value: string } }) =>
      setAnswers((current) => ({ ...current, [name]: event.target.value })),
  });

  async function send() {
    go("sending");
    setProblem("");
    try {
      const response = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...answers, source: document.referrer }),
      });
      const result = await response.json().catch(() => ({}));
      if (response.status === 400) {
        setProblem(result.error ?? "Please check your name and email.");
        return go("contact");
      }
      go(result.saved ? "saved" : "unsaved");
    } catch {
      go("unsaved");
    }
  }

  const summary = `Hi Klim, I'd like to talk about my ads.
I want: ${answers.goal}
Name: ${answers.name}
Website: ${answers.store}
Monthly ad spend: ${answers.spend}
What is going wrong: ${answers.problem}`;

  if (stage === "saved" || stage === "unsaved") {
    return (
      <div className="form">
        <h2 ref={heading} tabIndex={-1}>Now pick a time</h2>
        <a className="button" href={BOOKING}>Choose a time on Calendly</a>
        {stage === "saved"
          ? <p>Thanks, {answers.name}. I’ve got your answers and I’ll read them before we speak.</p>
          : <>
              <p>Your answers weren’t saved, so please send them to me on Instagram as well. You can still book a time with the button above.</p>
              <pre>{summary}</pre>
              <button type="button" className="back" onClick={() =>
                navigator.clipboard.writeText(summary).then(() => setCopied(true), () => setCopied(false))}>
                {copied ? "Copied" : "Copy my answers"}
              </button>
              <a href={INSTAGRAM_DM}>Open Instagram messages</a>
            </>}
      </div>
    );
  }

  if (stage === "contact") {
    return (
      <form className="form" onSubmit={(event) => { event.preventDefault(); go("business"); }}>
        <h2 ref={heading} tabIndex={-1}>Step 1 of 2: you</h2>
        {problem && <p className="problem" role="alert">{problem}</p>}
        <label>Your name<input required autoComplete="name" maxLength={120} {...field("name")} /></label>
        <label>Email<input required type="email" autoComplete="email" maxLength={200} {...field("email")} /></label>
        <label className="trap" aria-hidden="true">Leave this empty<input tabIndex={-1} autoComplete="off" {...field("website")} /></label>
        <button className="button">Continue</button>
      </form>
    );
  }

  return (
    <form className="form" onSubmit={(event) => { event.preventDefault(); void send(); }}>
      <h2 ref={heading} tabIndex={-1}>Step 2 of 2: the business</h2>
      <fieldset>
        <legend>What would you like?</legend>
        {GOALS.map((goal) => (
          <label className="pick" key={goal}>
            <input type="radio" {...field("goal")} value={goal} checked={answers.goal === goal} />{goal}
          </label>
        ))}
      </fieldset>
      <label>Website or Instagram link<input required maxLength={300} placeholder="yourbusiness.com" {...field("store")} /></label>
      <label>Monthly spend on ads
        <select required {...field("spend")}>
          <option value="" disabled>Choose one</option>
          <option>Not running ads yet</option>
          <option>Under $1,000</option>
          <option>$1,000 to $5,000</option>
          <option>$5,000 to $20,000</option>
          <option>Over $20,000</option>
        </select>
      </label>
      <label>What is going wrong?<textarea required maxLength={1500} placeholder="We get clicks but few customers." {...field("problem")} /></label>
      <button className="button" disabled={stage === "sending"}>{stage === "sending" ? "Sending" : "Send and pick a time"}</button>
      <button type="button" className="back" onClick={() => go("contact")}>Back</button>
    </form>
  );
}
