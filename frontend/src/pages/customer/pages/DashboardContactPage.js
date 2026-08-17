import React, { useState } from 'react';
import {
  FiCheckCircle,
  FiClock,
  FiMail,
  FiMapPin,
  FiPhone,
  FiSend,
} from 'react-icons/fi';
import {
  Button,
  PageHeader,
  PageShell,
  Section,
  SelectInput,
  TextArea,
  TextInput,
} from '../../../components/common/PageShell';
import { useAuthStore } from '../../../store/authStore';

const SERVICES_LIST = [
  'Chain-Link Fencing',
  'Metal Security Fence',
  'Boundary Wall Fence',
  'Wooden Privacy Fence',
  'Electric Security Fence',
  'Welded Mesh Panels',
  'Automated Gate Systems',
  'Fence Repair & Maintenance',
  'Other',
];

const CONTACT_CARDS = [
  {
    icon: FiMapPin,
    title: 'Our Office',
    lines: ['20/20 Chettiyar Kovil North Street,', 'Kuttalam – 609 801, Tamil Nadu'],
    tone: 'emerald',
  },
  {
    icon: FiPhone,
    title: 'Call Us',
    lines: ['+91 98423 82776', 'Mon–Sun: 9 AM – 10 PM'],
    tone: 'sky',
  },
  {
    icon: FiMail,
    title: 'Email Us',
    lines: ['kingkesav@yahoo.com'],
    tone: 'amber',
  },
  {
    icon: FiClock,
    title: 'Working Hours',
    lines: ['Monday – Sunday', '9:00 AM – 10:00 PM'],
    tone: 'slate',
  },
];

const TONE_MAP = {
  emerald: 'bg-emerald-50 text-emerald-700 ring-emerald-100',
  sky:     'bg-sky-50 text-sky-700 ring-sky-100',
  amber:   'bg-amber-50 text-amber-700 ring-amber-100',
  slate:   'bg-slate-100 text-slate-700 ring-slate-200',
};

export default function DashboardContactPage() {
  const { user } = useAuthStore();
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [formData, setFormData] = useState({
    firstName: user?.firstName || '',
    lastName: user?.lastName || '',
    email: user?.email || '',
    phone: user?.phone || '',
    service: '',
    location: '',
    message: '',
  });

  React.useEffect(() => {
    if (user) {
      setFormData((f) => ({
        ...f,
        firstName: f.firstName || user.firstName || '',
        lastName: f.lastName || user.lastName || '',
        email: f.email || user.email || '',
        phone: f.phone || user.phone || '',
      }));
    }
  }, [user]);

  const handleChange = (e) =>
    setFormData((f) => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    setSending(true);

    const whatsappMessage = `*New Enquiry from Customer Portal*\n\n` +
      `*Name:* ${formData.firstName} ${formData.lastName}\n` +
      `*Email:* ${formData.email}\n` +
      `*Registered Phone:* ${formData.phone}\n` +
      `*Service:* ${formData.service}\n` +
      `*Location:* ${formData.location}\n` +
      `*Message:* ${formData.message}`;

    const whatsappUrl = `https://wa.me/919842382776?text=${encodeURIComponent(whatsappMessage)}`;

    setTimeout(() => {
      setSending(false);
      setSubmitted(true);
      window.open(whatsappUrl, '_blank');
    }, 800);
  };

  return (
    <PageShell>
      <PageHeader
        eyebrow="Get in Touch"
        title="Contact Us"
        description="Have a fencing project in mind? Reach our team for a free site assessment and personalised quote."
      />

      {/* ── Contact info cards ── */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 mb-6">
        {CONTACT_CARDS.map(({ icon: Icon, title, lines, tone }) => (
          <div key={title} className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
            <span className={`inline-flex rounded-md p-2.5 ring-1 mb-3 ${TONE_MAP[tone]}`}>
              <Icon className="h-4 w-4" />
            </span>
            <p className="text-sm font-semibold text-slate-900 mb-1">{title}</p>
            {lines.map((line) => (
              <p key={line} className="text-sm text-slate-500 leading-6">{line}</p>
            ))}
          </div>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">

        {/* ── Contact Form ── */}
        <Section
          title="Send Us a Message"
          description="Fill in your details and we'll get back to you within 24 hours."
        >
          {submitted ? (
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <span className="mb-4 inline-flex rounded-full bg-emerald-50 p-4 text-emerald-700 ring-1 ring-emerald-200">
                <FiCheckCircle className="h-8 w-8" />
              </span>
              <h3 className="text-base font-bold text-slate-950 mb-2">Message Sent!</h3>
              <p className="text-sm text-slate-500 max-w-xs leading-6">
                Thank you for reaching out. Our team will contact you shortly with a personalised quote.
              </p>
              <Button
                variant="subtle"
                className="mt-6"
                onClick={() => { setSubmitted(false); setFormData({ firstName:'',lastName:'',email:'',phone:'',service:'',location:'',message:'' }); }}
              >
                Send Another Message
              </Button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <TextInput
                  id="contact-dash-firstname"
                  label="First Name"
                  name="firstName"
                  placeholder="John"
                  value={formData.firstName}
                  onChange={handleChange}
                  required
                />
                <TextInput
                  id="contact-dash-lastname"
                  label="Last Name"
                  name="lastName"
                  placeholder="Doe"
                  value={formData.lastName}
                  onChange={handleChange}
                  required
                />
              </div>

              <TextInput
                id="contact-dash-email"
                label="Email Address"
                icon={FiMail}
                type="email"
                name="email"
                placeholder="you@example.com"
                value={formData.email}
                onChange={handleChange}
                required
              />

              <TextInput
                id="contact-dash-phone"
                label="Phone Number"
                icon={FiPhone}
                type="tel"
                name="phone"
                placeholder="+91 98765 43210"
                value={formData.phone}
                onChange={handleChange}
              />

              <SelectInput
                id="contact-dash-service"
                label="Service Interested In"
                name="service"
                value={formData.service}
                onChange={handleChange}
                required
              >
                <option value="">— Select a service —</option>
                {SERVICES_LIST.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </SelectInput>

              <TextInput
                id="contact-dash-location"
                label="Project Location"
                icon={FiMapPin}
                name="location"
                placeholder="e.g. Kuttalam, Tamil Nadu"
                value={formData.location}
                onChange={handleChange}
              />

              <TextArea
                id="contact-dash-message"
                label="Project Details"
                name="message"
                placeholder="Describe your fencing requirement — area size, fence type, timeline, special needs..."
                value={formData.message}
                onChange={handleChange}
                required
              />

              <Button
                id="contact-dash-submit"
                type="submit"
                icon={sending ? undefined : FiSend}
                className="w-full"
                disabled={sending}
              >
                {sending ? (
                  <>
                    <span className="inline-block h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
                    Opening WhatsApp…
                  </>
                ) : (
                  'Send Message via WhatsApp'
                )}
              </Button>
            </form>
          )}
        </Section>

        {/* ── Right column: map + benefits ── */}
        <div className="space-y-5">
          {/* Embedded Map */}
          <Section title="Find Us">
            <div className="overflow-hidden rounded-md" style={{ height: 240 }}>
              <iframe
                title="Rathna Fence Office Location — Kuttalam, Tamil Nadu"
                src="https://www.openstreetmap.org/export/embed.html?bbox=79.5400%2C11.0900%2C79.5900%2C11.1300&layer=mapnik&marker=11.1071%2C79.5663"
                style={{ width: '100%', height: '100%', border: 'none', display: 'block' }}
                loading="lazy"
              />
            </div>
          </Section>

          {/* Benefits */}
          <Section title="Why Get a Quote from Us?">
            <div className="space-y-3">
              {[
                'Free site visit & assessment',
                'Competitive pricing, no hidden costs',
                'Turnkey installation with warranty',
                'Response within 24 hours',
                'Flexible payment options',
                '15+ years of trusted experience',
              ].map((point) => (
                <div key={point} className="flex items-center gap-3">
                  <FiCheckCircle className="h-4 w-4 shrink-0 text-emerald-600" />
                  <span className="text-sm text-slate-700">{point}</span>
                </div>
              ))}
            </div>
          </Section>
        </div>
      </div>
    </PageShell>
  );
}
