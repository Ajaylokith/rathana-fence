import React from 'react';
import { Link } from 'react-router-dom';
import {
  FiBox,
  FiCheckCircle,
  FiClipboard,
  FiDollarSign,
  FiMessageSquare,
  FiPhone,
  FiShield,
  FiTool,
  FiZap,
} from 'react-icons/fi';
import {
  ActionTile,
  Button,
  PageHeader,
  PageShell,
  Section,
  StatCard,
} from '../../../components/common/PageShell';

const STATS = [
  { label: 'Projects Completed', value: '500+', hint: 'Across South India', icon: FiCheckCircle, tone: 'emerald' },
  { label: 'Years Experience',   value: '15+',  hint: 'Since 2009',         icon: FiShield,      tone: 'sky'     },
  { label: 'Client Satisfaction', value: '98%', hint: 'Happy customers',    icon: FiZap,         tone: 'amber'   },
  { label: 'Expert Installers',  value: '50+',  hint: 'Certified team',     icon: FiTool,        tone: 'slate'   },
];

const SERVICES = [
  { icon: FiBox,          title: 'Chain-Link Fencing',   description: 'Durable & cost-effective perimeter security for homes and businesses.' },
  { icon: FiShield,       title: 'Metal Security Fence',  description: 'Heavy-duty steel panels for high-security industrial perimeters.' },
  { icon: FiClipboard,    title: 'Wooden Privacy Fence',  description: 'Natural beauty and privacy with premium treated timber.' },
  { icon: FiZap,          title: 'Electric Fencing',      description: 'Electrified perimeters for farms, warehouses, and high-risk sites.' },
  { icon: FiTool,         title: 'Welded Mesh Panels',    description: 'Rigid panel systems ideal for sports courts and commercial sites.' },
  { icon: FiDollarSign,   title: 'Automated Gates',       description: 'Smart motorised entry systems with remote and app control.' },
];

export default function DashboardHomePage() {
  return (
    <PageShell>
      <PageHeader
        eyebrow="Welcome to Rathna Fence"
        title="Your Fencing Solutions Partner"
        description="Premium fencing solutions across South India — from residential driveways to industrial perimeters. Quality craftsmanship, secured boundaries."
        actions={
          <>
            <Link to="/customer/enquiry">
              <Button icon={FiMessageSquare}>New Enquiry</Button>
            </Link>
            <Link to="/customer/cost-estimator">
              <Button variant="secondary" icon={FiDollarSign}>Cost Estimator</Button>
            </Link>
          </>
        }
      />

      {/* ── Stats ── */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 mb-6">
        {STATS.map((s) => (
          <StatCard key={s.label} label={s.label} value={s.value} hint={s.hint} icon={s.icon} tone={s.tone} />
        ))}
      </div>

      {/* ── About us ── */}
      <Section
        title="About Rathna Fence"
        description="Trusted since 2009 — delivering quality, reliability and craftsmanship."
        className="mb-6"
      >
        <div className="grid gap-6 md:grid-cols-2">
          <div>
            <p className="text-sm leading-7 text-slate-600">
              Rathna Fence is one of South India's most trusted fencing companies. With over 15 years of
              experience, we deliver premium fencing solutions for residential, commercial, agricultural,
              and industrial customers across Tamil Nadu, Karnataka, Andhra Pradesh, and beyond.
            </p>
            <p className="mt-3 text-sm leading-7 text-slate-600">
              Our certified installation team handles everything from site assessment and design to
              fabrication, installation, and after-sales maintenance — ensuring a seamless experience
              from enquiry to completion.
            </p>
          </div>
          <div className="space-y-3">
            {[
              { icon: FiCheckCircle, text: 'Free site visit & assessment for every project' },
              { icon: FiCheckCircle, text: 'Competitive pricing with no hidden charges' },
              { icon: FiCheckCircle, text: 'Turnkey installation with warranty coverage' },
              { icon: FiCheckCircle, text: 'Dedicated after-sales maintenance plans' },
              { icon: FiCheckCircle, text: 'Flexible payment options available' },
            ].map(({ icon: Icon, text }) => (
              <div key={text} className="flex items-start gap-3">
                <Icon className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                <span className="text-sm text-slate-700">{text}</span>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* ── Services ── */}
      <Section
        title="Our Services"
        description="We offer a full range of fencing solutions tailored to your needs."
        className="mb-6"
      >
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s) => (
            <ActionTile
              key={s.title}
              icon={s.icon}
              title={s.title}
              description={s.description}
              action={
                <Link to="/customer/enquiry">
                  <Button variant="subtle" className="text-xs px-3 py-1 min-h-0 h-8">
                    Enquire →
                  </Button>
                </Link>
              }
            />
          ))}
        </div>
      </Section>

      {/* ── Quick contact ── */}
      <Section title="Get in Touch" description="Reach our team for a free consultation.">
        <div className="grid gap-4 sm:grid-cols-3">
          {[
            { icon: FiPhone,       label: 'Call Us',       value: '+91 98423 82776',         sub: 'Mon–Sun, 9 AM – 10 PM' },
            { icon: FiMessageSquare, label: 'Email',       value: 'kingkesav@yahoo.com',     sub: 'We reply promptly' },
            { icon: FiClipboard,   label: 'Visit Us',      value: 'Kuttalam - 609801',        sub: '20/20 Chettiyar Kovil North St' },
          ].map(({ icon: Icon, label, value, sub }) => (
            <div key={label} className="flex items-start gap-4 rounded-lg border border-slate-200 bg-slate-50 p-4">
              <span className="rounded-md bg-emerald-50 p-2.5 text-emerald-700 ring-1 ring-emerald-100">
                <Icon className="h-4 w-4" />
              </span>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">{label}</p>
                <p className="mt-0.5 text-sm font-semibold text-slate-900">{value}</p>
                <p className="text-xs text-slate-500">{sub}</p>
              </div>
            </div>
          ))}
        </div>
      </Section>
    </PageShell>
  );
}
