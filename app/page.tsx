 "use client";

import { FormEvent, useState } from "react";

export default function Home() {
  const [message, setMessage] = useState("");
  const [extra, setExtra] = useState("");
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("idle");
    setSending(true);

    try {
      const response = await fetch("https://formsubmit.co/ajax/amikodavlasheridze188@gmail.com", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json",
        },
        body: JSON.stringify({
          message,
          additional_thoughts: extra || "(No additional message)",
          _subject: "A new message from Nita's page",
          _template: "table",
        }),
      });

      const result = await response.json();
      if (!response.ok || result.success !== "true") {
        throw new Error("Unable to send message");
      }
      setStatus("success");
      setMessage("");
      setExtra("");
    } catch {
      setStatus("error");
    } finally {
      setSending(false);
    }
  }

  return (
    <main>
      <section className="hero">
        <div className="hero-glow" />
        <p className="eyebrow">A LITTLE NOTE FOR YOU</p>
        <h1>Some moments<br /><em>stay with us.</em></h1>
        <p className="hero-copy">
          I wanted to put a few thoughts somewhere quiet — somewhere you could
          read them whenever you felt like it.
        </p>
        <a className="text-link" href="#our-moments">Take a look <span>↓</span></a>
        <div className="hero-mark" aria-hidden="true">N.</div>
      </section>

      <section className="intro section-wrap" id="our-moments">
        <p className="eyebrow">A THOUGHT I WANTED TO SHARE</p>
        <h2>It’s funny how a small moment<br className="desktop-break" /> can stay in your mind.</h2>
        <p className="body-copy">
          We didn’t know each other very well at first. Then, somehow, we made
          a few memories I still think about. I don’t want to turn them into
          something they weren’t — I just don’t want to pretend they meant
          nothing to me.
        </p>
      </section>

      <section className="memory-section section-wrap">
        <div className="section-heading">
          <p className="eyebrow">A FEW MEMORIES</p>
          <span className="tiny-line" />
        </div>
        <div className="photo-grid">
          <figure className="photo-card photo-one">
            <img src="/photos/nita-1.jpg" alt="A shared memory" />
            <figcaption>One little moment.</figcaption>
          </figure>
        </div>
        <p className="photo-note">
          These are just photographs. What matters more is what each of us
          remembers about those days.
        </p>
      </section>

      <section className="letter-section">
        <div className="letter-card">
          <p className="eyebrow">WHAT I NEVER REALLY SAID</p>
          <h2>I still think about<br /><em>those days.</em></h2>
          <p className="letter-copy">
            I know you told me you weren’t ready for a relationship, and I
            respect that. I’m not making this to change your mind or to ask
            you for a promise. I just wanted you to know that the time we
            spent together mattered to me, and that I still care.
          </p>
          <p className="letter-copy">
            I also know I can’t guess what you feel. I would rather hear your
            honest thoughts than make assumptions. Whatever your answer is,
            you don’t owe me a particular one.
          </p>
          <div className="signature">— A.</div>
        </div>
      </section>

      <section className="response-section section-wrap" id="your-turn">
        <p className="eyebrow">YOUR TURN</p>
        <h2>Can I hear<br /><em>your side?</em></h2>
        <p className="response-intro">
          If you feel comfortable, I’d really appreciate an honest answer.
          Take your time — there’s no pressure to reply, and no right or wrong
          thing to say.
        </p>

        <form className="response-form" onSubmit={handleSubmit}>
          <label htmlFor="message">
            What do you think about me and everything that happened between us?
          </label>
          <textarea
            id="message"
            value={message}
            onChange={(event) => setMessage(event.target.value)}
            placeholder="I think..."
            rows={5}
            maxLength={5000}
            required
          />

          <label htmlFor="extra">
            Is there anything else you would like me to know? <span>(optional)</span>
          </label>
          <textarea
            id="extra"
            value={extra}
            onChange={(event) => setExtra(event.target.value)}
            placeholder="Anything you want to say..."
            rows={3}
            maxLength={3000}
          />

          <button type="submit" disabled={sending || !message.trim()}>
            {sending ? "Sending..." : "Send your message"} <span aria-hidden="true">↗</span>
          </button>

          {status === "success" && (
            <p className="form-status success" role="status">
              Your message has been sent. Thank you for being honest.
            </p>
          )}
          {status === "error" && (
            <p className="form-status error" role="alert">
              Something went wrong. Please try again in a moment.
            </p>
          )}
          <p className="privacy-note">
            Your message will be sent privately to my email. You can leave this
            page without sending anything.
          </p>
        </form>
      </section>

      <footer>
        <span>Made with honesty, not expectations.</span>
        <span className="footer-heart">♡</span>
      </footer>
    </main>
  );
}
