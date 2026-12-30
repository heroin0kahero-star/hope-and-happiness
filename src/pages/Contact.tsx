import { useState, type FormEvent } from 'react';
import { Info, Instagram, Mail, MapPin, Phone, Clock, ExternalLink } from 'lucide-react';
import { SITE_INFO } from '../data/site';
import { SERVICES } from '../data/services';
import { StudioButton } from '../components/Buttons/StudioButton';
import {
  PlayfulStar,
  RainbowArch,
} from '../components/Illustrations/StudioArt';

interface FormValues {
  parentName: string;
  phone: string;
  email: string;
  childAge: string;
  service: string;
  contactMethod: string;
  message: string;
}

type FormErrors = Partial<Record<keyof FormValues, string>>;

const INITIAL_VALUES: FormValues = {
  parentName: '',
  phone: '',
  email: '',
  childAge: '',
  service: 'Occupational Therapy',
  contactMethod: 'Phone Call',
  message: '',
};

export default function Contact() {
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<FormErrors>({});
  const [reviewedPayload, setReviewedPayload] = useState<FormValues | null>(null);

  const validate = (v: FormValues): FormErrors => {
    const next: FormErrors = {};
    if (!v.parentName.trim()) next.parentName = 'Please enter parent or guardian name.';
    if (!v.phone.trim() || !/^[+\d\s()-]{7,18}$/.test(v.phone.trim())) {
      next.phone = 'Please enter a valid phone number.';
    }
    if (!v.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!v.childAge.trim()) next.childAge = "Please add the child's age or age range.";
    if (!v.message.trim()) next.message = 'Please include a brief enquiry note.';
    return next;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate(values);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length === 0) {
      setReviewedPayload({ ...values });
    } else {
      setReviewedPayload(null);
    }
  };

  const updateField = (field: keyof FormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const whatsappConfigured = SITE_INFO.whatsappNumber.trim().length > 0;
  const whatsappUrl =
    whatsappConfigured && reviewedPayload
      ? `https://wa.me/${SITE_INFO.whatsappNumber.replace(/\D/g, '')}?text=${encodeURIComponent(
          `Enquiry for ${SITE_INFO.name}\nParent: ${reviewedPayload.parentName}\nPhone: ${reviewedPayload.phone}\nEmail: ${reviewedPayload.email}\nChild age: ${reviewedPayload.childAge}\nService: ${reviewedPayload.service}\nPreferred contact: ${reviewedPayload.contactMethod}\nMessage: ${reviewedPayload.message}`
        )}`
      : null;

  return (
    <section className="relative overflow-x-clip bg-[#FFFDF6] pb-20 pt-28 sm:pt-36 lg:pb-28 lg:pt-40">
      <div
        aria-hidden="true"
        className="studio-dots pointer-events-none absolute inset-x-0 top-0 h-[50%] opacity-60"
      />
      <PlayfulStar
        className="animate-float pointer-events-none absolute right-[8%] top-28 hidden h-14 w-14 md:block"
        color="#FF806B"
      />

      <div className="relative mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-10">
        <div className="max-w-3xl">
          <p className="text-sm font-bold text-[#06243B]/65">
            Contact · {SITE_INFO.locationReference}
          </p>
          <h1 className="font-display mt-4 text-[clamp(2.7rem,6vw,5.2rem)] font-semibold leading-[0.98] tracking-[-0.025em] text-[#06243B]">
            Say hello to the centre.
          </h1>
          <p className="mt-5 max-w-xl text-base font-semibold leading-relaxed text-[#06243B]/75">
            [ADD CONTACT PAGE INTRO — FORM VALIDATION IS ACTIVE; DELIVERY CONNECTS ONCE CLINIC ENDPOINT OR WHATSAPP NUMBER IS SUPPLIED]
          </p>
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left column: Placeholders + Maps Card */}
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-[36px] bg-[#FDF2B8] p-7 sm:p-8">
              <h2 className="font-display text-2xl font-semibold text-[#06243B]">
                Clinic details.
              </h2>
              <dl className="mt-6 space-y-5 text-sm">
                <div className="flex items-start gap-3.5">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#06243B]" aria-hidden="true" />
                  <div>
                    <dt className="font-extrabold text-[#06243B]">Address</dt>
                    <dd className="mt-0.5 font-semibold text-[#06243B]/75">
                      {SITE_INFO.contactPlaceholders.address}
                    </dd>
                  </div>
                </div>
                <div className="flex items-start gap-3.5">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#06243B]" aria-hidden="true" />
                  <div>
                    <dt className="font-extrabold text-[#06243B]">Phone</dt>
                    <dd className="mt-0.5 font-semibold text-[#06243B]/75">
                      {SITE_INFO.contactPlaceholders.phone}
                    </dd>
                  </div>
                </div>
                <div className="flex items-start gap-3.5">
                  <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[#06243B]" aria-hidden="true" />
                  <div>
                    <dt className="font-extrabold text-[#06243B]">Email</dt>
                    <dd className="mt-0.5 font-semibold text-[#06243B]/75">
                      {SITE_INFO.contactPlaceholders.email}
                    </dd>
                  </div>
                </div>
                <div className="flex items-start gap-3.5">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#06243B]" aria-hidden="true" />
                  <div>
                    <dt className="font-extrabold text-[#06243B]">Opening Hours</dt>
                    <dd className="mt-0.5 font-semibold text-[#06243B]/75">
                      {SITE_INFO.contactPlaceholders.hours}
                    </dd>
                  </div>
                </div>
              </dl>

              <a
                href={SITE_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-7 inline-flex min-h-[44px] items-center gap-2.5 rounded-full bg-[#06243B] px-5 py-2.5 text-sm font-bold text-[#FFFDF6] transition-colors hover:bg-[#123854]"
              >
                <Instagram className="h-4 w-4" aria-hidden="true" />
                <span>@{SITE_INFO.instagramHandle}</span>
              </a>
            </div>

            {/* Map placeholder card */}
            <div className="relative overflow-hidden rounded-[36px] bg-[#DCF0FA] p-8">
              <RainbowArch className="pointer-events-none absolute -bottom-8 -right-6 w-48 opacity-85" />
              <div className="relative min-h-[190px]">
                <p className="text-xs font-bold text-[#06243B]/60">Location Map</p>
                <h3 className="font-display mt-2 text-2xl font-semibold text-[#06243B]">
                  {SITE_INFO.contactPlaceholders.maps}
                </h3>
                <p className="mt-2 max-w-xs text-sm font-semibold text-[#06243B]/72">
                  Reference area: {SITE_INFO.locationReference}. Embed the clinic&apos;s verified map link once available.
                </p>
              </div>
            </div>
          </div>

          {/* Right column: Validated Enquiry Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-[40px] border border-[#06243B]/10 bg-[#FFFDF6] p-6 shadow-studio sm:p-10"
            >
              <h2 className="font-display text-3xl font-semibold text-[#06243B]">
                Enquiry form.
              </h2>
              <p className="mt-2 text-sm font-semibold text-[#06243B]/65">
                All fields validate locally in this preview. No messages are sent to a live server yet.
              </p>

              <div className="mt-8 grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="parentName"
                    className="mb-1.5 block text-sm font-bold text-[#06243B]"
                  >
                    Parent name
                  </label>
                  <input
                    id="parentName"
                    type="text"
                    value={values.parentName}
                    onChange={(e) => updateField('parentName', e.target.value)}
                    placeholder="Enter parent or guardian name"
                    aria-invalid={Boolean(errors.parentName)}
                    className="min-h-[48px] w-full rounded-2xl border-2 border-[#06243B]/12 bg-[#FFFDF6] px-4 text-sm font-semibold text-[#06243B] placeholder:text-[#06243B]/38 focus:border-[#06243B] focus:outline-none"
                  />
                  {errors.parentName && (
                    <p className="mt-1.5 text-xs font-bold text-[#b83724]">
                      {errors.parentName}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="phone"
                    className="mb-1.5 block text-sm font-bold text-[#06243B]"
                  >
                    Phone number
                  </label>
                  <input
                    id="phone"
                    type="tel"
                    value={values.phone}
                    onChange={(e) => updateField('phone', e.target.value)}
                    placeholder="Enter contact number"
                    aria-invalid={Boolean(errors.phone)}
                    className="min-h-[48px] w-full rounded-2xl border-2 border-[#06243B]/12 bg-[#FFFDF6] px-4 text-sm font-semibold text-[#06243B] placeholder:text-[#06243B]/38 focus:border-[#06243B] focus:outline-none"
                  />
                  {errors.phone && (
                    <p className="mt-1.5 text-xs font-bold text-[#b83724]">
                      {errors.phone}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="mb-1.5 block text-sm font-bold text-[#06243B]"
                  >
                    Email address
                  </label>
                  <input
                    id="email"
                    type="email"
                    value={values.email}
                    onChange={(e) => updateField('email', e.target.value)}
                    placeholder="Enter email address"
                    aria-invalid={Boolean(errors.email)}
                    className="min-h-[48px] w-full rounded-2xl border-2 border-[#06243B]/12 bg-[#FFFDF6] px-4 text-sm font-semibold text-[#06243B] placeholder:text-[#06243B]/38 focus:border-[#06243B] focus:outline-none"
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-xs font-bold text-[#b83724]">
                      {errors.email}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="childAge"
                    className="mb-1.5 block text-sm font-bold text-[#06243B]"
                  >
                    Child&apos;s age
                  </label>
                  <input
                    id="childAge"
                    type="text"
                    value={values.childAge}
                    onChange={(e) => updateField('childAge', e.target.value)}
                    placeholder="e.g. 4 years"
                    aria-invalid={Boolean(errors.childAge)}
                    className="min-h-[48px] w-full rounded-2xl border-2 border-[#06243B]/12 bg-[#FFFDF6] px-4 text-sm font-semibold text-[#06243B] placeholder:text-[#06243B]/38 focus:border-[#06243B] focus:outline-none"
                  />
                  {errors.childAge && (
                    <p className="mt-1.5 text-xs font-bold text-[#b83724]">
                      {errors.childAge}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="service"
                    className="mb-1.5 block text-sm font-bold text-[#06243B]"
                  >
                    Service of interest
                  </label>
                  <select
                    id="service"
                    value={values.service}
                    onChange={(e) => updateField('service', e.target.value)}
                    className="min-h-[48px] w-full rounded-2xl border-2 border-[#06243B]/12 bg-[#FFFDF6] px-4 text-sm font-semibold text-[#06243B] focus:border-[#06243B] focus:outline-none"
                  >
                    {SERVICES.map((svc) => (
                      <option key={svc.slug} value={svc.title}>
                        {svc.title}
                      </option>
                    ))}
                    <option value="General Enquiry">General Enquiry</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="contactMethod"
                    className="mb-1.5 block text-sm font-bold text-[#06243B]"
                  >
                    Preferred contact method
                  </label>
                  <select
                    id="contactMethod"
                    value={values.contactMethod}
                    onChange={(e) => updateField('contactMethod', e.target.value)}
                    className="min-h-[48px] w-full rounded-2xl border-2 border-[#06243B]/12 bg-[#FFFDF6] px-4 text-sm font-semibold text-[#06243B] focus:border-[#06243B] focus:outline-none"
                  >
                    <option value="Phone Call">Phone Call</option>
                    <option value="WhatsApp">WhatsApp</option>
                    <option value="Email">Email</option>
                  </select>
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="message"
                    className="mb-1.5 block text-sm font-bold text-[#06243B]"
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    rows={4}
                    value={values.message}
                    onChange={(e) => updateField('message', e.target.value)}
                    placeholder="Share a brief note about your enquiry"
                    aria-invalid={Boolean(errors.message)}
                    className="w-full rounded-2xl border-2 border-[#06243B]/12 bg-[#FFFDF6] p-4 text-sm font-semibold text-[#06243B] placeholder:text-[#06243B]/38 focus:border-[#06243B] focus:outline-none"
                  />
                  {errors.message && (
                    <p className="mt-1.5 text-xs font-bold text-[#b83724]">
                      {errors.message}
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-4">
                <StudioButton type="submit" variant="primary" showArrow>
                  Validate Enquiry Preview
                </StudioButton>
                <button
                  type="button"
                  onClick={() => {
                    setValues(INITIAL_VALUES);
                    setErrors({});
                    setReviewedPayload(null);
                  }}
                  className="px-3 py-2 text-sm font-bold text-[#06243B]/65 underline decoration-[#06243B]/25 underline-offset-4 hover:text-[#06243B]"
                >
                  Clear form
                </button>
              </div>

              {/* Honest mockup notice — NEVER fakes submission success */}
              {reviewedPayload && (
                <div
                  role="status"
                  className="mt-7 rounded-[28px] bg-[#E9E3FA] p-6 text-[#06243B]"
                >
                  <div className="flex items-start gap-3">
                    <Info className="mt-0.5 h-5 w-5 shrink-0 text-[#06243B]" aria-hidden="true" />
                    <div>
                      <h3 className="font-display text-lg font-semibold">
                        Form validated — not yet connected to a backend
                      </h3>
                      <p className="mt-1.5 text-sm font-semibold leading-relaxed text-[#06243B]/80">
                        This demonstration mockup does not send or store enquiries. Once the clinic provides a live email endpoint or official WhatsApp number, this button will deliver the message directly.
                      </p>
                      <dl className="mt-4 grid gap-2 border-t border-[#06243B]/12 pt-4 text-xs font-semibold text-[#06243B]/78 sm:grid-cols-2">
                        <div>
                          <dt className="font-extrabold">Parent</dt>
                          <dd>{reviewedPayload.parentName}</dd>
                        </div>
                        <div>
                          <dt className="font-extrabold">Service</dt>
                          <dd>{reviewedPayload.service}</dd>
                        </div>
                        <div>
                          <dt className="font-extrabold">Contact Method</dt>
                          <dd>{reviewedPayload.contactMethod}</dd>
                        </div>
                        <div>
                          <dt className="font-extrabold">Child&apos;s Age</dt>
                          <dd>{reviewedPayload.childAge}</dd>
                        </div>
                      </dl>
                      {whatsappUrl ? (
                        <a
                          href={whatsappUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#06243B] px-5 py-2.5 text-xs font-bold text-[#FFFDF6]"
                        >
                          <span>Continue on WhatsApp</span>
                          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      ) : (
                        <p className="mt-4 text-xs font-bold text-[#06243B]/65">
                          WhatsApp fallback stays disabled until the clinic&apos;s real phone number is configured.
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
