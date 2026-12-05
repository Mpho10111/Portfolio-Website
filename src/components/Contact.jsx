import { useEffect, useRef, useState } from 'react';
import emailjs from 'emailjs-com';
import { FiArrowUp, FiX } from 'react-icons/fi';
import { FaEnvelope, FaGithub, FaLinkedin, FaWhatsapp } from 'react-icons/fa';
import { contact, site } from '../data/site';
import './Contact.css';

const socialIcons = { LinkedIn: <FaLinkedin aria-hidden="true" />, GitHub: <FaGithub aria-hidden="true" />, Email: <FaEnvelope aria-hidden="true" />, WhatsApp: <FaWhatsapp aria-hidden="true" /> };

export default function Contact() {
  const [open, setOpen] = useState(false);
  const [status, setStatus] = useState('');
  const [isSending, setIsSending] = useState(false);
  const dialogRef = useRef(null);
  const sendingRef = useRef(false);

  useEffect(() => {
    if (!open) return;
    const dialog = dialogRef.current;
    const opener = document.activeElement;
    const homepageY = window.scrollY;
    const previousOverflow = document.body.style.overflow;
    dialog.showModal();
    document.body.style.overflow = 'hidden';
    dialog.querySelector('#contact-name').focus({ preventScroll: true });
    return () => {
      dialog.close();
      document.body.style.overflow = previousOverflow;
      window.scrollTo({ top: homepageY, behavior: 'instant' });
      opener?.focus({ preventScroll: true });
    };
  }, [open]);

  const sendEmail = async event => {
    event.preventDefault();
    if (sendingRef.current) return;
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;
    if (!serviceId || !templateId || !publicKey) {
      setStatus('Email service is not configured yet. You can contact me using the email link below.');
      return;
    }
    sendingRef.current = true;
    setIsSending(true);
    setStatus('Sending...');
    try {
      await emailjs.sendForm(serviceId, templateId, form, publicKey);
      setStatus('Message sent successfully!');
      form.reset();
    } catch {
      setStatus('Something went wrong. Please try again, or use the email link below.');
    } finally {
      sendingRef.current = false;
      setIsSending(false);
    }
  };

  return <>
    <section id="contact" className="connect" aria-labelledby="connect-heading">
      <div className="container">
        <p className="connect-eyebrow">{contact.label}</p>
        <h2 id="connect-heading">{contact.heading}<span>.</span></h2>
        <p className="connect-introduction">{contact.description}</p>
        <div className="connect-actions">
          <button className="button button-primary" onClick={() => setOpen(true)} aria-haspopup="dialog" aria-controls="contact-dialog">Get in touch</button>
          {site.cvUrl ? <a className="button button-secondary" href={site.cvUrl} download>Download CV ↗</a> : <button className="button button-secondary" disabled aria-describedby="connect-cv-note">Download CV ↗</button>}
        </div>
        {!site.cvUrl && <p id="connect-cv-note" className="connect-cv-note">CV available once uploaded.</p>}
        <ul className="connect-socials" aria-label="Social and email links">{contact.links.map(link => <li key={link.label}><a href={link.href} {...(link.href.startsWith('https:') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>{socialIcons[link.label]}{link.label}<span aria-hidden="true"> ↗</span></a></li>)}</ul>
      </div>
    </section>
    <footer className="site-footer"><div className="container"><p>Designed to tell my story.</p><a href="#home" onClick={event => { event.preventDefault(); window.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' }); document.querySelector('.wordmark')?.focus({ preventScroll: true }); }}>Back to top <FiArrowUp aria-hidden="true" /></a></div></footer>
    <dialog id="contact-dialog" className="connect-dialog" ref={dialogRef} aria-labelledby="contact-dialog-heading" onCancel={event => { event.preventDefault(); setOpen(false); }} onClick={event => { if (event.target === event.currentTarget) setOpen(false); }}>
      <header className="connect-dialog-header"><h3 id="contact-dialog-heading">Get in touch<span>.</span></h3><button className="connect-close" onClick={() => setOpen(false)} aria-label="Close contact form"><FiX aria-hidden="true" /></button></header>
      <form onSubmit={sendEmail} aria-busy={isSending}>
        <fieldset disabled={isSending}>
          <label htmlFor="contact-name">Name <span>(required)</span></label><input id="contact-name" name="user_name" type="text" autoComplete="name" required pattern=".*\S.*" />
          <label htmlFor="contact-email">Email <span>(required)</span></label><input id="contact-email" name="user_email" type="email" autoComplete="email" required />
          <label htmlFor="contact-phone">Phone <span>(optional)</span></label><input id="contact-phone" name="phone" type="tel" autoComplete="tel" />
          <label htmlFor="contact-subject">Subject <span>(optional)</span></label><input id="contact-subject" name="subject" type="text" />
          <label htmlFor="contact-message">Message <span>(required)</span></label><textarea id="contact-message" name="message" rows="4" required />
        </fieldset>
        <button className="button button-primary" type="submit" disabled={isSending}>{isSending ? 'Sending...' : 'Send message'}</button>
        <p className="connect-status" role="status" aria-live="polite" aria-atomic="true">{status}</p>
      </form>
      <a className="connect-email" href={contact.links.find(link => link.label === 'Email').href}>Prefer email? {contact.email}</a>
    </dialog>
  </>;
}
