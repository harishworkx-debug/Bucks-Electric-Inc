import { useState, type FormEvent } from 'react';
import { MapPin, Phone, Clock3, ExternalLink, CheckCircle2, Send } from 'lucide-react';
import { CallButton } from '@/components/CallButton';
import { PageHero } from '@/components/PageHero';
import { SERVICES } from '@/data/services';
import { SERVICE_AREAS } from '@/data/areas';
import { Link } from '@/lib/router';
import { breadcrumbSchema } from '@/lib/schema';
import { useSeo } from '@/lib/seo';
import { SITE } from '@/lib/site';

export function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState(SERVICES[0]?.name ?? 'Electrical Repair');
  const [area, setArea] = useState(SERVICE_AREAS[0]?.name ?? 'Rapid City, SD');
  const [details, setDetails] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;
    setSubmitted(true);
  };
  useSeo({
    title: 'Contact Electrician in Rapid City, SD | Bucks Electric',
    description:
      'Need to contact an electrician in Rapid City, SD? Call Bucks Electric at (605) 930-4504 or visit 1720A Samco Rd for consultations, quotes, and emergency dispatch.',
    path: '/contact-us',
    jsonLd: [
      breadcrumbSchema([
        { name: 'Home', path: '/' },
        { name: 'Contact Us', path: '/contact-us' },
      ]),
    ],
  });

  return (
    <>
      <PageHero
        eyebrow="Contact Electrician Rapid City"
        title="Contact Bucks Electric for Electrical Service"
        description="Phone is the fastest way to reach us. Call (605) 930-4504 to describe your electrical problem or project, and speak directly with our team."
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Contact Us', path: '/contact-us' },
        ]}
      />

      <section className="bg-white py-20 lg:py-24">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 lg:grid-cols-[1fr_1.2fr] lg:px-8">
          <div className="space-y-6">
            <div className="rounded-2xl border border-navy-100 p-8 shadow-sm">
              <p className="eyebrow">Phone</p>
              <a
                href={SITE.phoneHref}
                className="mt-3 inline-flex items-center gap-3 text-3xl font-extrabold text-navy-900 transition hover:text-navy-600 sm:text-4xl"
              >
                <Phone className="h-8 w-8 text-volt-600" aria-hidden="true" />
                {SITE.phoneDisplay}
              </a>
              <p className="mt-4 leading-relaxed text-navy-700">
                Call us to talk through your electrical problem or project.
              </p>
              <CallButton label="Call Now" className="mt-6 w-full sm:w-auto" />
            </div>

            <div className="space-y-6 rounded-2xl border border-navy-100 p-8">
              <div className="flex gap-4">
                <MapPin className="mt-1 h-6 w-6 shrink-0 text-navy-600" aria-hidden="true" />
                <div>
                  <h2 className="text-lg text-navy-900">Business address</h2>
                  <address className="mt-2 not-italic leading-relaxed text-navy-700">
                    Buck's Electric Inc
                    <br />
                    {SITE.streetAddress}
                    <br />
                    {`${SITE.city}, ${SITE.region} ${SITE.postalCode}`}
                    <br />
                    United States
                  </address>
                </div>
              </div>
              <div className="flex gap-4">
                <Clock3 className="mt-1 h-6 w-6 shrink-0 text-navy-600" aria-hidden="true" />
                <div>
                  <h2 className="text-lg text-navy-900">How to reach us</h2>
                  <p className="mt-2 leading-relaxed text-navy-700">
                    Call {SITE.phoneDisplay} and describe what you need. If the problem is urgent, switch off power to
                    the affected circuit when it is safe to do so, then call us.
                  </p>
                </div>
              </div>
              <a
                href={SITE.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-bold text-navy-900 underline decoration-volt-500 decoration-2 underline-offset-4 hover:text-navy-600"
              >
                View our Google Maps listing
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="space-y-8">
            <div className="rounded-2xl border border-navy-100 bg-white p-8 shadow-sm">
              <p className="eyebrow">Request a Quote or Schedule Service</p>
              <h2 className="mt-2 text-2xl font-extrabold text-navy-900">
                Tell Us About Your Electrical Project
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-navy-700">
                Prefer to send project details first? Share your service needs and location below, or call{' '}
                <a href={SITE.phoneHref} className="font-bold text-navy-900 underline decoration-volt-500">
                  {SITE.phoneDisplay}
                </a>{' '}
                for immediate dispatch.
              </p>

              {submitted ? (
                <div className="mt-6 rounded-xl border border-emerald-200 bg-emerald-50 p-6 text-emerald-950">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-emerald-600" aria-hidden="true" />
                    <div>
                      <h3 className="font-bold text-emerald-900">Quote Request Prepared</h3>
                      <p className="mt-1 text-sm leading-relaxed text-emerald-800">
                        Thank you, <span className="font-semibold">{name}</span>. Your request for{' '}
                        <span className="font-semibold">{service}</span> in{' '}
                        <span className="font-semibold">{area}</span> has been recorded. For fastest scheduling or
                        urgent electrical issues, please call us directly at{' '}
                        <a href={SITE.phoneHref} className="font-bold underline">
                          {SITE.phoneDisplay}
                        </a>
                        .
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          setSubmitted(false);
                          setName('');
                          setPhone('');
                          setDetails('');
                        }}
                        className="mt-4 text-sm font-bold text-emerald-900 underline hover:text-emerald-700"
                      >
                        Submit another request
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="contact-name" className="block text-sm font-semibold text-navy-900">
                        Your Name *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="John Doe"
                        className="mt-1.5 w-full rounded-lg border border-navy-200 px-3.5 py-2.5 text-sm text-navy-900 focus:border-volt-500 focus:outline-none focus:ring-2 focus:ring-volt-500/20"
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-phone" className="block text-sm font-semibold text-navy-900">
                        Phone Number *
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="(605) 555-0199"
                        className="mt-1.5 w-full rounded-lg border border-navy-200 px-3.5 py-2.5 text-sm text-navy-900 focus:border-volt-500 focus:outline-none focus:ring-2 focus:ring-volt-500/20"
                      />
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="contact-service" className="block text-sm font-semibold text-navy-900">
                        Service Needed
                      </label>
                      <select
                        id="contact-service"
                        value={service}
                        onChange={(e) => setService(e.target.value)}
                        className="mt-1.5 w-full rounded-lg border border-navy-200 bg-white px-3.5 py-2.5 text-sm text-navy-900 focus:border-volt-500 focus:outline-none focus:ring-2 focus:ring-volt-500/20"
                      >
                        {SERVICES.map((s) => (
                          <option key={s.slug} value={s.name}>
                            {s.name}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label htmlFor="contact-area" className="block text-sm font-semibold text-navy-900">
                        Property Location
                      </label>
                      <select
                        id="contact-area"
                        value={area}
                        onChange={(e) => setArea(e.target.value)}
                        className="mt-1.5 w-full rounded-lg border border-navy-200 bg-white px-3.5 py-2.5 text-sm text-navy-900 focus:border-volt-500 focus:outline-none focus:ring-2 focus:ring-volt-500/20"
                      >
                        {SERVICE_AREAS.map((a) => (
                          <option key={a.slug} value={a.name}>
                            {a.name}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-details" className="block text-sm font-semibold text-navy-900">
                      Project or Issue Details
                    </label>
                    <textarea
                      id="contact-details"
                      rows={3}
                      value={details}
                      onChange={(e) => setDetails(e.target.value)}
                      placeholder="Describe what you are experiencing (e.g., tripping breaker, 200A panel upgrade, EV charger install)..."
                      className="mt-1.5 w-full rounded-lg border border-navy-200 px-3.5 py-2.5 text-sm text-navy-900 focus:border-volt-500 focus:outline-none focus:ring-2 focus:ring-volt-500/20"
                    />
                  </div>

                  <button type="submit" className="btn-primary w-full justify-center gap-2 sm:w-auto">
                    <Send className="h-4 w-4" aria-hidden="true" />
                    Request Service Quote
                  </button>
                </form>
              )}
            </div>

            <div className="relative min-h-[320px] overflow-hidden rounded-2xl shadow-lg ring-1 ring-navy-100">
              <iframe
                src={SITE.mapsEmbedSrc}
                title="Map showing Buck's Electric Inc at 1720A Samco Rd, Rapid City, SD"
                className="absolute inset-0 h-full w-full border-0"
                allowFullScreen
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-navy-100 bg-navy-50/60 py-16">
        <div className="mx-auto max-w-7xl px-5 text-center lg:px-8">
          <h2 className="text-2xl font-extrabold text-navy-900 sm:text-3xl">
            Explore Our Electrical Services & Black Hills Coverage
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-base text-navy-700">
            Bucks Electric provides code-compliant electrical repairs, 200A panel upgrades, EV charger installations, and commercial contracting across Rapid City and 9 surrounding Black Hills communities.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link to="/electrical-services" className="btn-secondary">
              Browse All 10 Services
            </Link>
            <Link to="/service-areas" className="btn-outline">
              Browse All 10 Service Areas
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
