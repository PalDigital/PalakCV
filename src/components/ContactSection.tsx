import { useEffect, useState, type FormEvent } from 'react';
import { AlertCircle, CheckCircle2, Mail, Phone } from 'lucide-react';
import { PROFILE, SERVICES_LIST } from '../data/portfolioData';
import { LinkedInIcon } from './BrandIcons';

interface FormValues {
  name: string;
  email: string;
  phone: string;
  service: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  phone?: string;
  service?: string;
  message?: string;
}

const SERVICE_OPTIONS = [
  ...SERVICES_LIST.map((s) => s.title),
  'Full-Time / Contract Role',
  'General Consultation',
];

export function ContactSection({ preselectedService }: { preselectedService?: string }) {
  const [values, setValues] = useState<FormValues>({
    name: '',
    email: '',
    phone: '',
    service: SERVICES_LIST[0].title,
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [receipt, setReceipt] = useState<{ referenceId: string; submittedAt: string } | null>(null);

  useEffect(() => {
    if (!preselectedService) return;
    const match = SERVICE_OPTIONS.find(
      (opt) => opt.toLowerCase() === preselectedService.toLowerCase()
    );
    setValues((prev) => ({
      ...prev,
      service: match ?? preselectedService,
    }));
  }, [preselectedService]);

  const validate = (form: FormValues): FormErrors => {
    const next: FormErrors = {};
    if (form.name.trim().length < 2) {
      next.name = 'Please enter your full name (at least 2 characters).';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    const digits = form.phone.replace(/\D/g, '');
    if (digits.length < 7 || digits.length > 15) {
      next.phone = 'Please enter a valid contact number.';
    }
    if (!form.service.trim()) {
      next.service = 'Please select a service.';
    }
    if (form.message.trim().length < 10) {
      next.message = 'Please write your message (at least 10 characters).';
    }
    return next;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitError(null);
    const validationErrors = validate(values);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setSubmitting(true);
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      });
      const data = await response.json();
      if (!response.ok || !data.success) {
        throw new Error(data.error || 'Unable to send your message right now.');
      }
      setReceipt({
        referenceId: data.referenceId,
        submittedAt: data.submittedAt,
      });
      setValues({
        name: '',
        email: '',
        phone: '',
        service: SERVICES_LIST[0].title,
        message: '',
      });
      setErrors({});
    } catch (err) {
      setSubmitError(
        err instanceof Error ? err.message : 'Something went wrong while sending your message.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="bg-[#F3F4F7] pt-10 pb-20 lg:pt-14 lg:pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl border border-zinc-200/80 p-7 sm:p-10 lg:p-14">
          {/* Centered Section Heading */}
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-zinc-950 text-center mb-10 lg:mb-12">
            Get in Touch with Me!
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
            {/* Left Card: Email, Contact Number, LinkedIn Profile */}
            <div className="lg:col-span-4 rounded-2xl border border-zinc-200/90 p-7 sm:p-8 flex flex-col justify-between space-y-7">
              <a
                href={`mailto:${PROFILE.email}`}
                className="group block focus-visible:outline-2 focus-visible:outline-violet-700 rounded-lg"
              >
                <Mail className="w-5 h-5 text-violet-700 mb-2.5" aria-hidden="true" />
                <p className="text-sm font-semibold text-zinc-950">Email:</p>
                <p className="mt-1 text-sm text-zinc-600 group-hover:text-violet-700 transition-colors break-all">
                  {PROFILE.email}
                </p>
              </a>

              <a
                href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`}
                className="group block focus-visible:outline-2 focus-visible:outline-violet-700 rounded-lg"
              >
                <Phone className="w-5 h-5 text-violet-700 mb-2.5" aria-hidden="true" />
                <p className="text-sm font-semibold text-zinc-950">Contact Number:</p>
                <p className="mt-1 text-sm text-zinc-600 group-hover:text-violet-700 transition-colors tabular-nums">
                  {PROFILE.phone}
                </p>
              </a>

              <a
                href={PROFILE.socials.linkedin}
                target="_blank"
                rel="noreferrer"
                className="group block focus-visible:outline-2 focus-visible:outline-violet-700 rounded-lg"
              >
                <LinkedInIcon className="w-5 h-5 text-violet-700 mb-2.5" />
                <p className="text-sm font-semibold text-zinc-950">LinkedIn Profile:</p>
                <p className="mt-1 text-sm text-zinc-600 group-hover:text-violet-700 transition-colors">
                  linkedin.com/in/palakpatel
                </p>
              </a>
            </div>

            {/* Right Card: Contact Form */}
            <div className="lg:col-span-8 rounded-2xl border border-zinc-200/90 p-7 sm:p-8 lg:p-9">
              {receipt ? (
                <div className="py-6 space-y-5" role="status" aria-live="polite">
                  <div className="w-12 h-12 rounded-xl bg-violet-50 text-violet-700 flex items-center justify-center">
                    <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-display text-2xl font-bold text-zinc-950">
                      Inquiry Received
                    </h3>
                    <p className="mt-2 text-sm sm:text-base text-zinc-600 leading-relaxed">
                      Thank you for reaching out. Your project brief has been logged and I will get
                      back to you within 24 hours.
                    </p>
                  </div>
                  <div className="p-4 rounded-xl bg-[#F3F4F7] border border-zinc-200 text-xs text-zinc-600 font-mono space-y-1">
                    <p>Reference ID: {receipt.referenceId}</p>
                    <p>Submitted: {new Date(receipt.submittedAt).toLocaleString()}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setReceipt(null)}
                    className="px-5 py-2.5 text-sm font-semibold text-white bg-violet-700 hover:bg-violet-800 rounded-xl transition-colors"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  {/* Row 1: Full Name & Email */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="contact-name" className="sr-only">
                        Full Name
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        required
                        value={values.name}
                        onChange={(e) => {
                          setValues((v) => ({ ...v, name: e.target.value }));
                          if (errors.name) setErrors((err) => ({ ...err, name: undefined }));
                        }}
                        placeholder="Full Name"
                        className={`w-full px-4 py-3.5 text-sm rounded-xl border bg-[#F5F6F8] text-zinc-950 placeholder:text-zinc-400 focus:outline-none focus:bg-white focus:ring-2 focus:ring-violet-600/25 ${
                          errors.name ? 'border-red-500' : 'border-zinc-200 focus:border-violet-700'
                        }`}
                      />
                      {errors.name && (
                        <p className="mt-1.5 text-xs text-red-600 flex items-center gap-1">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.name}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="contact-email" className="sr-only">
                        Email Address
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        required
                        value={values.email}
                        onChange={(e) => {
                          setValues((v) => ({ ...v, email: e.target.value }));
                          if (errors.email) setErrors((err) => ({ ...err, email: undefined }));
                        }}
                        placeholder="Email Address"
                        className={`w-full px-4 py-3.5 text-sm rounded-xl border bg-[#F5F6F8] text-zinc-950 placeholder:text-zinc-400 focus:outline-none focus:bg-white focus:ring-2 focus:ring-violet-600/25 ${
                          errors.email ? 'border-red-500' : 'border-zinc-200 focus:border-violet-700'
                        }`}
                      />
                      {errors.email && (
                        <p className="mt-1.5 text-xs text-red-600 flex items-center gap-1">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.email}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Row 2: Contact Number & Service Required */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="contact-phone" className="sr-only">
                        Contact Number
                      </label>
                      <input
                        id="contact-phone"
                        name="phone"
                        type="tel"
                        required
                        value={values.phone}
                        onChange={(e) => {
                          setValues((v) => ({ ...v, phone: e.target.value }));
                          if (errors.phone) setErrors((err) => ({ ...err, phone: undefined }));
                        }}
                        placeholder="Contact Number"
                        className={`w-full px-4 py-3.5 text-sm rounded-xl border bg-[#F5F6F8] text-zinc-950 placeholder:text-zinc-400 focus:outline-none focus:bg-white focus:ring-2 focus:ring-violet-600/25 ${
                          errors.phone ? 'border-red-500' : 'border-zinc-200 focus:border-violet-700'
                        }`}
                      />
                      {errors.phone && (
                        <p className="mt-1.5 text-xs text-red-600 flex items-center gap-1">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.phone}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="contact-service" className="sr-only">
                        Service Required
                      </label>
                      <select
                        id="contact-service"
                        name="service"
                        value={values.service}
                        onChange={(e) => {
                          setValues((v) => ({ ...v, service: e.target.value }));
                          if (errors.service) setErrors((err) => ({ ...err, service: undefined }));
                        }}
                        className={`w-full px-4 py-3.5 text-sm rounded-xl border bg-[#F5F6F8] text-zinc-950 focus:outline-none focus:bg-white focus:ring-2 focus:ring-violet-600/25 ${
                          errors.service ? 'border-red-500' : 'border-zinc-200 focus:border-violet-700'
                        }`}
                      >
                        {SERVICE_OPTIONS.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                      {errors.service && (
                        <p className="mt-1.5 text-xs text-red-600 flex items-center gap-1">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.service}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Row 3: Write Your Message */}
                  <div>
                    <label htmlFor="contact-message" className="sr-only">
                      Write Your Message
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={5}
                      required
                      value={values.message}
                      onChange={(e) => {
                        setValues((v) => ({ ...v, message: e.target.value }));
                        if (errors.message) setErrors((err) => ({ ...err, message: undefined }));
                      }}
                      placeholder="Write your message"
                      className={`w-full px-4 py-3.5 text-sm rounded-xl border bg-[#F5F6F8] text-zinc-950 placeholder:text-zinc-400 focus:outline-none focus:bg-white focus:ring-2 focus:ring-violet-600/25 ${
                        errors.message ? 'border-red-500' : 'border-zinc-200 focus:border-violet-700'
                      }`}
                    />
                    {errors.message && (
                      <p className="mt-1.5 text-xs text-red-600 flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.message}</span>
                      </p>
                    )}
                  </div>

                  {submitError && (
                    <div
                      className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700 flex items-center gap-2"
                      role="alert"
                    >
                      <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>{submitError}</span>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-violet-700 hover:bg-violet-800 disabled:opacity-60 rounded-xl transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-700"
                  >
                    <span>{submitting ? 'Sending Message...' : 'Send Me Message'}</span>
                    <Mail className="w-4 h-4" aria-hidden="true" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
