import { useState } from 'react';
import { Check, CircleCheck, Copy, LoaderCircle, Mail, MessageSquare, Send } from 'lucide-react';
import { content } from '../content.js';
import Section from './Section.jsx';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const EMPTY = { name: '', email: '', message: '', 'bot-field': '' };
const USE_NETLIFY_FORMS = import.meta.env.VITE_NETLIFY_FORMS === 'true';

function validate(values) {
  const errors = {};
  if (values.name.trim().length < 2) errors.name = 'Please enter your name.';
  if (!EMAIL_PATTERN.test(values.email.trim())) errors.email = 'Please enter a valid email.';
  if (values.message.trim().length < 10) errors.message = 'Please write at least a short message.';
  return errors;
}

/** Submits to Netlify Forms when VITE_NETLIFY_FORMS is set; otherwise sending is simulated. */
async function sendMessage(values) {
  if (!USE_NETLIFY_FORMS) {
    await new Promise((resolve) => setTimeout(resolve, 700));
    return;
  }
  const response = await fetch('/', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({ 'form-name': 'contact', ...values }).toString(),
  });
  if (!response.ok) throw new Error(`Sending failed (${response.status})`);
}

function CopyEmail() {
  const [copyState, setCopyState] = useState('idle'); // idle | copied | failed
  const { email } = content.person;
  const copied = copyState === 'copied';

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setCopyState('copied');
    } catch {
      // Clipboard access can be blocked (e.g. outside HTTPS); the user can still copy it by hand.
      setCopyState('failed');
    }
    setTimeout(() => setCopyState('idle'), 2500);
  }

  return (
    <div className="copy-email">
      <a href={`mailto:${email}`}>
        <Mail size={18} aria-hidden="true" />
        {email}
      </a>
      <button type="button" className="icon-btn" onClick={copy} aria-label="Copy email address">
        {copied ? <Check size={18} aria-hidden="true" /> : <Copy size={18} aria-hidden="true" />}
      </button>
      <span className="copy-email__status" role="status">
        {copied && 'Copied!'}
        {copyState === 'failed' && 'Copy failed. Please select the address and copy it.'}
      </span>
    </div>
  );
}

export default function Contact() {
  const [values, setValues] = useState(EMPTY);
  const [attempted, setAttempted] = useState(false);
  const [status, setStatus] = useState('idle'); // idle | sending | sent | error
  const errors = attempted ? validate(values) : {};

  const field = (name) => ({
    id: `contact-${name}`,
    name,
    value: values[name],
    onChange: (event) => setValues((previous) => ({ ...previous, [name]: event.target.value })),
    'aria-invalid': errors[name] ? true : undefined,
    'aria-describedby': errors[name] ? `contact-${name}-error` : undefined,
  });

  async function handleSubmit(event) {
    event.preventDefault();
    setAttempted(true);
    const found = validate(values);
    const firstInvalid = ['name', 'email', 'message'].find((name) => found[name]);
    if (firstInvalid) {
      document.getElementById(`contact-${firstInvalid}`)?.focus();
      return;
    }
    setStatus('sending');
    try {
      await sendMessage(values);
      setStatus('sent');
    } catch {
      setStatus('error');
    }
  }

  const error = (name) =>
    errors[name] && (
      <p className="field__error" id={`contact-${name}-error`}>
        {errors[name]}
      </p>
    );

  return (
    <Section id="contact" title="Contact" icon={MessageSquare} className="contact">
      <div className="contact__grid">
        <div className="contact__intro">
          <p className="contact__title">{content.contact.title}</p>
          <p>{content.contact.text}</p>
          <CopyEmail />
        </div>

        {status === 'sent' ? (
          <div className="contact__success" role="status">
            <CircleCheck size={40} aria-hidden="true" />
            <p className="contact__title">Thank you, {values.name.trim().split(' ')[0]}!</p>
            <p>Your message has been sent. I will reply to {values.email.trim()} soon.</p>
            <button
              type="button"
              className="btn btn--ghost"
              onClick={() => {
                setValues(EMPTY);
                setAttempted(false);
                setStatus('idle');
              }}
            >
              Send another message
            </button>
          </div>
        ) : (
          <form className="contact__form" onSubmit={handleSubmit} noValidate>
            <div className="field">
              <label htmlFor="contact-name">Name</label>
              <input {...field('name')} type="text" autoComplete="name" />
              {error('name')}
            </div>
            <div className="field">
              <label htmlFor="contact-email">Email</label>
              <input {...field('email')} type="email" autoComplete="email" />
              {error('email')}
            </div>
            <div className="field field--full">
              <label htmlFor="contact-message">Message</label>
              <textarea {...field('message')} rows={5} />
              {error('message')}
            </div>
            <div className="honeypot" aria-hidden="true">
              <label>
                Leave this empty
                <input {...field('bot-field')} tabIndex={-1} autoComplete="off" />
              </label>
            </div>
            {status === 'error' && (
              <p className="form-alert field--full" role="alert">
                Sending failed. Please try again or write to me by email.
              </p>
            )}
            <button
              type="submit"
              className="btn btn--primary field--full"
              disabled={status === 'sending'}
            >
              {status === 'sending' ? (
                <LoaderCircle className="spin" size={18} aria-hidden="true" />
              ) : (
                <Send size={18} aria-hidden="true" />
              )}
              {status === 'sending' ? 'Sending…' : 'Send message'}
            </button>
          </form>
        )}
      </div>
    </Section>
  );
}
