"use client";

import React, { useState } from "react";
import { Check, Mail, MapPin, Phone } from "lucide-react";

interface ContactFormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

type ContactErrors = Partial<Record<keyof ContactFormState, string>>;

export default function ContactPage() {
  const [form, setForm] = useState<ContactFormState>({
    name: "",
    email: "",
    subject: "Showroom Appointment",
    message: "",
  });
  const [errors, setErrors] = useState<ContactErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (field: keyof ContactFormState, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: ContactErrors = {};
    if (!form.name.trim()) nextErrors.name = "Please enter your name.";
    if (!form.email.trim()) {
      nextErrors.email = "Please enter your email address.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (!form.message.trim()) {
      nextErrors.message = "Please enter a short message.";
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setSubmitted(true);
    setForm({
      name: "",
      email: "",
      subject: "Showroom Appointment",
      message: "",
    });
  };

  return (
    <div className="animate-fade-in">
      <section className="border-b border-stone bg-ivory-dark/40 py-14 lg:py-20">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <p className="text-[11px] tracking-[0.22em] text-walnut uppercase">
            Private Inquiries &amp; Trade
          </p>
          <h1 className="mt-3 font-serif text-4xl text-charcoal sm:text-5xl lg:text-6xl">
            Contact
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-charcoal/70 sm:text-base">
            Arrange a private viewing at our Mercer Street showroom, request
            material swatches, or connect with our architectural trade team.
          </p>
        </div>
      </section>

      <section className="py-14 lg:py-20">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-10">
          {/* Showroom Information */}
          <div className="space-y-8 lg:col-span-5">
            <div className="border border-stone bg-white/50 p-8">
              <p className="text-[11px] tracking-[0.2em] text-walnut uppercase">
                Flagship Showroom
              </p>
              <h2 className="mt-2 font-serif text-3xl text-charcoal">
                ATELIER NOIR
              </h2>

              <div className="mt-6 space-y-5 text-sm text-charcoal/80">
                <div className="flex items-start gap-3">
                  <MapPin
                    className="mt-0.5 h-4 w-4 shrink-0 text-walnut"
                    strokeWidth={1.5}
                  />
                  <div>
                    <p className="font-medium text-charcoal">Address</p>
                    <p>18 Mercer Street, New York, NY 10013, USA</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail
                    className="mt-0.5 h-4 w-4 shrink-0 text-walnut"
                    strokeWidth={1.5}
                  />
                  <div>
                    <p className="font-medium text-charcoal">Email</p>
                    <a
                      href="mailto:hello@ateliernoir.example"
                      className="hover:text-walnut hover:underline"
                    >
                      hello@ateliernoir.example
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone
                    className="mt-0.5 h-4 w-4 shrink-0 text-walnut"
                    strokeWidth={1.5}
                  />
                  <div>
                    <p className="font-medium text-charcoal">Telephone</p>
                    <p>+1 (212) 555-0148</p>
                  </div>
                </div>
              </div>

              <div className="mt-8 border-t border-stone pt-6 text-xs text-charcoal/65">
                <p className="font-medium tracking-[0.14em] text-charcoal uppercase">
                  Showroom Hours
                </p>
                <p className="mt-1.5">Tuesday – Saturday: 10:00 AM – 6:00 PM</p>
                <p>Sunday &amp; Monday: By Private Appointment</p>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-7">
            <div className="border border-stone bg-white/50 p-6 sm:p-10">
              <h2 className="font-serif text-3xl text-charcoal">
                Send an Inquiry
              </h2>
              <p className="mt-2 text-sm text-charcoal/70">
                All inquiries on this concept website are simulated locally in
                your browser.
              </p>

              {submitted ? (
                <div
                  role="status"
                  className="mt-8 border border-walnut/40 bg-ivory p-6"
                >
                  <div className="flex items-center gap-2.5 text-walnut">
                    <Check className="h-5 w-5" />
                    <span className="font-serif text-2xl text-charcoal">
                      Inquiry Received (Demo)
                    </span>
                  </div>
                  <p className="mt-2 text-sm text-charcoal/75">
                    Thank you for reaching out to ATELIER NOIR. This is a
                    simulated confirmation—no external message was transmitted.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="mt-5 border border-charcoal px-5 py-2 text-xs tracking-[0.18em] text-charcoal uppercase hover:bg-charcoal hover:text-ivory"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  className="mt-8 space-y-5"
                >
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="mb-1.5 block text-xs tracking-[0.14em] text-charcoal/75 uppercase"
                      >
                        Name *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={form.name}
                        onChange={(e) => handleChange("name", e.target.value)}
                        placeholder="Elena Vance"
                        className="w-full border border-stone bg-ivory/70 px-4 py-3 text-sm text-charcoal focus:border-walnut focus:outline-none"
                      />
                      {errors.name && (
                        <p role="alert" className="mt-1 text-xs text-walnut">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="mb-1.5 block text-xs tracking-[0.14em] text-charcoal/75 uppercase"
                      >
                        Email *
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={form.email}
                        onChange={(e) => handleChange("email", e.target.value)}
                        placeholder="you@example.com"
                        className="w-full border border-stone bg-ivory/70 px-4 py-3 text-sm text-charcoal focus:border-walnut focus:outline-none"
                      />
                      {errors.email && (
                        <p role="alert" className="mt-1 text-xs text-walnut">
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="mb-1.5 block text-xs tracking-[0.14em] text-charcoal/75 uppercase"
                    >
                      Subject
                    </label>
                    <select
                      id="contact-subject"
                      value={form.subject}
                      onChange={(e) => handleChange("subject", e.target.value)}
                      className="w-full border border-stone bg-ivory/70 px-4 py-3 text-sm text-charcoal focus:border-walnut focus:outline-none"
                    >
                      <option value="Showroom Appointment">
                        Showroom Appointment
                      </option>
                      <option value="Material Swatch Request">
                        Material Swatch Request
                      </option>
                      <option value="Trade & Architectural Inquiry">
                        Trade &amp; Architectural Inquiry
                      </option>
                      <option value="Custom Dimensions">
                        Custom Dimensions
                      </option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="mb-1.5 block text-xs tracking-[0.14em] text-charcoal/75 uppercase"
                    >
                      Message *
                    </label>
                    <textarea
                      id="contact-message"
                      rows={5}
                      value={form.message}
                      onChange={(e) => handleChange("message", e.target.value)}
                      placeholder="Tell us about your project, timeline, or pieces of interest..."
                      className="w-full border border-stone bg-ivory/70 px-4 py-3 text-sm text-charcoal focus:border-walnut focus:outline-none"
                    />
                    {errors.message && (
                      <p role="alert" className="mt-1 text-xs text-walnut">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-charcoal px-8 py-4 text-xs tracking-[0.2em] text-ivory uppercase transition-colors hover:bg-walnut sm:w-auto"
                  >
                    Send Message
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
