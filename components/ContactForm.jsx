'use client';

import { useState } from 'react';
import { FORM } from '@/lib/content';

/**
 * The live form posts to action="#" with no method, so where submissions go is unknown
 * (see the audit, "Needs integration configuration"). This component posts JSON to
 * NEXT_PUBLIC_FORM_ENDPOINT. Set that variable, or swap handleSubmit for your provider's
 * SDK. Field names match the live form exactly so existing automations keep working.
 */
export default function ContactForm() {
  const [state, setState] = useState('idle');
  const [error, setError] = useState('');

  async function handleSubmit(event) {
    event.preventDefault();
    const endpoint = process.env.NEXT_PUBLIC_FORM_ENDPOINT;
    if (!endpoint) {
      setState('unconfigured');
      return;
    }
    setState('sending');
    const data = Object.fromEntries(new FormData(event.currentTarget));
    data.area = new FormData(event.currentTarget).getAll('area');
    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error(`Request failed: ${res.status}`);
      setState('sent');
    } catch (err) {
      setError(err.message);
      setState('error');
    }
  }

  if (state === 'sent') {
    return (
      <div className="card" role="status">
        <h3>Thank you — your message is with us.</h3>
        <p>We typically respond within 24 business hours.</p>
      </div>
    );
  }

  return (
    <form className="form" onSubmit={handleSubmit} noValidate>
      <div className="field">
        <label htmlFor="full_name">Full Name</label>
        <input id="full_name" name="full_name" autoComplete="name" placeholder="Full Name" required />
      </div>
      <div className="field">
        <label htmlFor="email">Email Address</label>
        <input id="email" name="email" type="email" autoComplete="email" placeholder="Email Address" required />
      </div>
      <div className="field">
        <label htmlFor="phone">Phone Number</label>
        <input id="phone" name="phone" type="tel" autoComplete="tel" placeholder="Phone Number" />
      </div>
      <div className="field">
        <label htmlFor="industry">Industry</label>
        <select id="industry" name="industry" defaultValue="">
          <option value="">Industry</option>
          {FORM.industries.map((i) => <option key={i}>{i}</option>)}
        </select>
      </div>

      <fieldset className="field full" style={{ border: 0, padding: 0, margin: 0 }}>
        <legend style={{ fontSize: 13, fontWeight: 600, color: 'var(--sub)', padding: 0 }}>Area of Interest</legend>
        <div className="checks" style={{ marginTop: 10 }}>
          {FORM.areas.map((a) => (
            <label className="check" key={a}>
              <input type="checkbox" name="area" value={a} /> {a}
            </label>
          ))}
        </div>
      </fieldset>

      <div className="field full">
        <label htmlFor="message">Message</label>
        <textarea id="message" name="message" placeholder="Message" />
      </div>

      <div className="field full">
        <label className="check">
          <input type="checkbox" name="consent" required />
          <span className="consent">{FORM.consent}</span>
        </label>
        <p className="consent" style={{ margin: '10px 0 0' }}>{FORM.privacy}</p>
      </div>

      <div className="field full">
        <button className="btn btn-mag arrow" type="submit" disabled={state === 'sending'}>
          {state === 'sending' ? 'Sending…' : 'Submit'}
        </button>
        {state === 'unconfigured' && (
          <p className="note" role="alert">
            NEXT_PUBLIC_FORM_ENDPOINT is not set, so nothing was sent. Point it at your form
            provider — the live site&apos;s endpoint is still unknown.
          </p>
        )}
        {state === 'error' && <p className="note" role="alert">{error}</p>}
      </div>
    </form>
  );
}
