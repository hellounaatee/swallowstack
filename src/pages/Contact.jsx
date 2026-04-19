import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, Globe, Send, CheckCircle, AlertCircle } from 'lucide-react';

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: 'easeOut' } },
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const contactInfo = [
  {
    icon: Mail,
    label: 'Email',
    value: 'contact@swallowstack.com',
    href: 'mailto:contact@swallowstack.com',
    id: 'contact-email',
  },
  {
    icon: Phone,
    label: 'Phone',
    value: '+91-XXXXXXXXXX',
    href: 'tel:+91XXXXXXXXXX',
    id: 'contact-phone',
  },
  {
    icon: Globe,
    label: 'Website',
    value: 'www.swallowstack.com',
    href: 'https://www.swallowstack.com',
    id: 'contact-website',
  },
];

const Contact = () => {
  const [form, setForm] = useState({ name: '', email: '', mobile: '', message: '' });
  const [status, setStatus] = useState(null); // null | 'success' | 'error'
  const [submitting, setSubmitting] = useState(false);
  const [errors, setErrors] = useState({});

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Name is required.';
    if (!form.email.trim()) e.email = 'Email is required.';
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = 'Enter a valid email.';
    if (!form.mobile.trim()) e.mobile = 'Mobile number is required.';
    if (!form.message.trim()) e.message = 'Message is required.';
    return e;
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    if (errors[e.target.name]) setErrors({ ...errors, [e.target.name]: '' });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setSubmitting(true);
    // Simulate API call
    await new Promise((r) => setTimeout(r, 1200));
    setStatus('success');
    setSubmitting(false);
    setForm({ name: '', email: '', mobile: '', message: '' });
  };

  const fields = [
    { name: 'name', label: 'Name', type: 'text', placeholder: 'Your full name' },
    { name: 'email', label: 'Email Address', type: 'email', placeholder: 'your@email.com' },
    { name: 'mobile', label: 'Mobile Number', type: 'tel', placeholder: '+91 XXXXX XXXXX' },
  ];

  return (
    <div className="pt-20">
      {/* ─── Hero ─── */}
      <section className="section bg-cream-50" id="contact-hero">
        <div className="container-custom max-w-4xl mx-auto text-center">
          <motion.div initial="hidden" animate="visible" variants={stagger}>
            <motion.span
              variants={fadeUp}
              className="inline-block px-4 py-1.5 rounded-full bg-coral-50 text-coral-600 text-sm font-semibold border border-coral-100 mb-6"
            >
              Contact Us
            </motion.span>
            <motion.h1 variants={fadeUp} className="heading-xl text-slate-900 mb-5">
              Let's Build Something Great Together
            </motion.h1>
            <motion.p variants={fadeUp} className="text-lg text-slate-600 leading-relaxed max-w-2xl mx-auto">
              Have an idea, project, or business challenge? We're here to help. Fill out the form and our team
              will get in touch with you.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* ─── Form + Info ─── */}
      <section className="section bg-white" id="contact-form-section">
        <div className="container-custom">
          <div className="grid lg:grid-cols-5 gap-14 max-w-5xl mx-auto">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="lg:col-span-3"
              id="contact-form-wrapper"
            >
              {status === 'success' ? (
                <div className="flex flex-col items-center justify-center text-center py-16 bg-teal-50 rounded-2xl border border-teal-100">
                  <CheckCircle size={48} className="text-teal-500 mb-4" />
                  <h3 className="font-display font-bold text-2xl text-slate-900 mb-2">Message Sent!</h3>
                  <p className="text-slate-500 max-w-xs">
                    Thank you for reaching out. We'll get back to you within 24 hours.
                  </p>
                  <button
                    onClick={() => setStatus(null)}
                    className="mt-6 text-coral-600 text-sm font-medium hover:underline"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5" id="contact-form">
                  {fields.map((f) => (
                    <div key={f.name}>
                      <label
                        htmlFor={`field-${f.name}`}
                        className="input-label"
                      >
                        {f.label}
                      </label>
                      <input
                        id={`field-${f.name}`}
                        name={f.name}
                        type={f.type}
                        value={form[f.name]}
                        onChange={handleChange}
                        placeholder={f.placeholder}
                        className={`input-field ${errors[f.name] ? 'border-red-400 focus:border-red-400' : ''}`}
                      />
                      {errors[f.name] && (
                        <p className="mt-1 text-red-500 text-xs flex items-center gap-1">
                          <AlertCircle size={12} /> {errors[f.name]}
                        </p>
                      )}
                    </div>
                  ))}

                  <div>
                    <label htmlFor="field-message" className="input-label">Message</label>
                    <textarea
                      id="field-message"
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      placeholder="Tell us about your project or idea..."
                      rows={5}
                      className={`input-field resize-none ${errors.message ? 'border-red-400 focus:border-red-400' : ''}`}
                    />
                    {errors.message && (
                      <p className="mt-1 text-red-500 text-xs flex items-center gap-1">
                        <AlertCircle size={12} /> {errors.message}
                      </p>
                    )}
                  </div>

                  <motion.button
                    type="submit"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    disabled={submitting}
                    className="btn-primary w-full gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
                    id="contact-submit-btn"
                  >
                    {submitting ? (
                      <span className="flex items-center gap-2">
                        <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
                        </svg>
                        Sending…
                      </span>
                    ) : (
                      <>
                        Send Message <Send size={16} />
                      </>
                    )}
                  </motion.button>
                </form>
              )}
            </motion.div>

            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="lg:col-span-2 flex flex-col justify-start gap-6"
              id="contact-info"
            >
              <div>
                <h2 className="font-display font-bold text-2xl text-slate-900 mb-2">Get in Touch</h2>
                <p className="text-slate-500 text-sm leading-relaxed">
                  Reach out through the form or contact us directly using the details below. We typically respond
                  within one business day.
                </p>
              </div>

              <div className="space-y-4">
                {contactInfo.map(({ icon: Icon, label, value, href, id }) => (
                  <a
                    key={id}
                    id={id}
                    href={href}
                    target={href.startsWith('http') ? '_blank' : undefined}
                    rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    className="flex items-start gap-4 p-4 bg-slate-50 rounded-xl border border-slate-100 group hover:border-coral-200 transition-colors duration-200"
                  >
                    <div className="w-10 h-10 rounded-lg bg-coral-50 flex items-center justify-center flex-shrink-0">
                      <Icon size={18} className="text-coral-500" />
                    </div>
                    <div>
                      <p className="text-xs text-slate-400 font-medium mb-0.5">{label}</p>
                      <p className="text-slate-700 text-sm font-medium group-hover:text-coral-600 transition-colors">
                        {value}
                      </p>
                    </div>
                  </a>
                ))}
              </div>

              <div className="bg-coral-500 rounded-2xl p-6 text-white">
                <h3 className="font-display font-semibold text-lg mb-2">Working Hours</h3>
                <p className="text-white/80 text-sm leading-relaxed">
                  Monday – Friday: 9:00 AM – 6:00 PM (IST)<br />
                  Saturday: 10:00 AM – 2:00 PM (IST)<br />
                  Sunday: Closed
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
