import React, { useEffect, useState } from 'react';
import { briefs, getProject, projects } from '../data/projects';

const EMAIL = 'hello@generx.in';
const GENERAL = 'General enquiry';

/**
 * The site has no server, so the form prepares an email in the visitor's own
 * mail app. To send directly instead, replace `handleSubmit` with a request to
 * your form service and only show a success message once it confirms delivery.
 */
export const ContactSection: React.FC<{ projectId?: string }> = ({ projectId }) => {
  const [topic, setTopic] = useState(GENERAL);
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [opened, setOpened] = useState(false);

  useEffect(() => {
    const project = getProject(projectId);
    if (project) setTopic(project.title);
  }, [projectId]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const body = `${message}\n\n${name}`;
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(topic)}&body=${encodeURIComponent(body)}`;
    setOpened(true);
  };

  return (
    <section id="contact" className="on-person section bg-person-light">
      <div className="page grid gap-x-16 gap-y-12 lg:grid-cols-[1.1fr_1fr]">
        <div className="flex flex-col items-start">
          <h2 className="title-xl">Have a system to build?</h2>
          <p className="mt-6 max-w-[32rem] text-lg leading-relaxed sm:text-xl sm:leading-relaxed">
            Tell us the problem and we’ll help shape the system. We also welcome research collaborations and questions
            about our results.
          </p>
          <p className="mt-8 lg:mt-auto">
            <a href={`mailto:${EMAIL}`} className="title-md !text-2xl underline decoration-2 underline-offset-8 hover:decoration-4 sm:!text-3xl">
              {EMAIL}
            </a>
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5 rounded-2xl bg-white p-5 sm:p-8">
          <div>
            <label htmlFor="contact-topic" className="mb-1.5 block font-medium">
              What is it about?
            </label>
            <select id="contact-topic" value={topic} onChange={(e) => setTopic(e.target.value)} className="field">
              <option>{GENERAL}</option>
              <option>Research collaboration</option>
              {[...projects, ...briefs].map((p) => (
                <option key={p.id}>{p.title}</option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="contact-name" className="mb-1.5 block font-medium">
              Your name
            </label>
            <input
              id="contact-name"
              required
              autoComplete="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="field"
            />
          </div>
          <div>
            <label htmlFor="contact-message" className="mb-1.5 block font-medium">
              Message
            </label>
            <textarea
              id="contact-message"
              required
              rows={5}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="field"
            />
          </div>
          <div>
            <button type="submit" aria-describedby="contact-note" className="btn btn-primary">
              Write email
            </button>
            <p id="contact-note" role="status" className="mt-3 text-[0.9375rem] text-slate">
              {opened
                ? `Your email app should now show a draft. Send it from there. If nothing opened, write to ${EMAIL}.`
                : 'This opens a draft in your email app. Nothing is sent until you send it.'}
            </p>
          </div>
        </form>
      </div>
    </section>
  );
};
