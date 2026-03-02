import { useState } from 'react';
import SEOMeta from '../../components/SEOMeta/SEOMeta';
import { api } from '../../services/api';
import styles from './Contact.module.css';

const INITIAL = { name: '', email: '', phone: '', subject: '', message: '' };

export default function Contact() {
  const [form, setForm]       = useState(INITIAL);
  const [errors, setErrors]   = useState({});
  const [success, setSuccess] = useState(false);
  const [apiError, setApiError] = useState('');
  const [loading, setLoading] = useState(false);

  const validate = () => {
    const e = {};
    if (!form.name.trim())    e.name    = 'Name is required';
    if (!form.email.trim())   e.email   = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Invalid email';
    if (!form.message.trim()) e.message = 'Message is required';
    return e;
  };

  const onChange = e => setForm(p => ({ ...p, [e.target.name]: e.target.value }));

  const onSubmit = async e => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setErrors({}); setApiError(''); setLoading(true);
    try {
      await api.post('/enquiries/index.php', form);
      setSuccess(true);
      setForm(INITIAL);
    } catch (err) {
      setApiError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <SEOMeta title="Contact Us" description="Get in touch with MatrimonyApp support team." />
      <div className="page-hero">
        <h1>Contact Us</h1>
        <p>We're here to help you find your perfect match</p>
      </div>
      <div className={`container ${styles.layout}`}>
        <div className={styles.info}>
          <h2>Get In Touch</h2>
          <p>Have questions? We'd love to hear from you.</p>
          <div className={styles.infoItems}>
            <div className={styles.infoItem}><span>📧</span><span>care@sangamvivah.in</span></div>
            <div className={styles.infoItem}><span>📞</span><span>+91 9315812799</span></div>
            <div className={styles.infoItem}><span>📍</span><span>A-4,LGF, near Vardhman Mall, Sector 19B <br /> Nanda Enclave, Sector 19, Dwarka, Delhi, 110075</span></div>
            <div className={styles.infoItem}><span>⏰</span><span>Mon–Sat, 11AM–4PM IST</span></div>
          </div>
        </div>

        <div className={`card ${styles.formCard}`}>
          <h2>Send a Message</h2>
          {success && <div className="alert alert-success">✅ Thank you! We'll get back to you within 24 hours.</div>}
          {apiError && <div className="alert alert-error">{apiError}</div>}

          <form onSubmit={onSubmit} noValidate>
            <div className="form-group">
              <label>Name *</label>
              <input name="name" type="text" className={`form-control ${errors.name ? 'error' : ''}`}
                value={form.name} onChange={onChange} placeholder="Your full name" />
              {errors.name && <p className="error-msg">{errors.name}</p>}
            </div>
            <div className="form-group">
              <label>Email *</label>
              <input name="email" type="email" className={`form-control ${errors.email ? 'error' : ''}`}
                value={form.email} onChange={onChange} placeholder="your@email.com" />
              {errors.email && <p className="error-msg">{errors.email}</p>}
            </div>
            <div className="form-group">
              <label>Phone</label>
              <input name="phone" type="tel" className="form-control"
                value={form.phone} onChange={onChange} placeholder="+91 9876543210" />
            </div>
            <div className="form-group">
              <label>Subject</label>
              <input name="subject" type="text" className="form-control"
                value={form.subject} onChange={onChange} placeholder="How can we help?" />
            </div>
            <div className="form-group">
              <label>Message *</label>
              <textarea name="message" className={`form-control ${errors.message ? 'error' : ''}`}
                value={form.message} onChange={onChange} rows={5} placeholder="Write your message..." />
              {errors.message && <p className="error-msg">{errors.message}</p>}
            </div>
            <button type="submit" className="btn btn-primary" style={{ width: '100%' }} disabled={loading}>
              {loading ? 'Sending...' : 'Send Message'}
            </button>
          </form>
        </div>
      </div>
    </>
  );
}
