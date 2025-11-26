// src/components/contact/ContactForm.jsx
import React, { useState } from "react";
import {
  TbScale,
  TbUserCircle,
  TbPhone,
  TbMail,
  TbApps,
  TbMessage2,
  TbSend,
  TbMapPin,
  TbPhoneCall,
  TbClockHour4,
} from "react-icons/tb";
import { useTranslation } from 'react-i18next'


export default function ContactForm() {
  const goldA = "#c6a15b";
  const goldB = "#a8833e";
  const phoneNumber = "+97468164000";
  const email = "info@alkhaldiawfirm.net";
 const { t, i18n } = useTranslation()
  const [form, setForm] = useState({
    fullName: "",
    phone: "",
    email: "",
    service: "",
    message: "",
  });
  const [submitting, setSubmitting] = useState(false);

  function updateField(k, v) {
    setForm((p) => ({ ...p, [k]: v }));
  }

  async function onSubmit(e) {
    e.preventDefault();
    setSubmitting(true);
    try {
      await new Promise((r) => setTimeout(r, 900));
      alert("Thanks! Your request has been sent.");
      setForm({ fullName: "", phone: "", email: "", service: "", message: "" });
    } catch {
      alert("Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  // Quick Contact functionality
  const handleCallNow = () => {
    window.open(`tel:${phoneNumber}`, '_self');
  };

  const handleSendEmail = () => {
    window.open(`mailto:${email}`, '_self');
  };

  const handleWhatsappChat = () => {
    window.open(`https://wa.me/${phoneNumber}`, '_blank');
  };

  return (
    <section className="relative bg-[#f6f7f9] py-10 sm:py-12">
      <div className="mx-auto max-w-6xl px-4">
        {/* Grid: Form (8) + Sidebar (4) */}
        <div className="grid gap-6 lg:grid-cols-12">
          {/* Left — Contact Form */}
          <div className="lg:col-span-8">
            <form onSubmit={onSubmit} className="rounded-3xl bg-white shadow-[0_24px_60px_rgba(10,10,10,.08)] ring-1 ring-black/5">
              {/* Card header */}
              <div className="flex items-center gap-2 border-b border-black/5 px-6 py-4">
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-md bg-[#f2f3f5] ring-1 ring-black/10">
                  <TbScale className="text-[16px] text-[#6f7a86]" />
                </span>
                <span className="text-[15px] font-semibold text-[#2b3441]">
                  CONTACT FORM
                </span>
              </div>

              {/* Form body */}
              <div className="px-6 py-6">
                {/* Section title */}
                <div className="mb-4 flex items-center gap-2">
                  <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#f2f3f5] ring-1 ring-black/10">
                    <TbUserCircle className="text-[14px] text-[#6f7a86]" />
                  </span>
                  <h3 className="text-[16px] font-semibold text-[#2b3441]">
                    Contact Information
                  </h3>
                </div>

                {/* Inputs grid */}
                <div className="grid gap-4 lg:grid-cols-2">
                  {/* Full name */}
                  <Field
                    label="Full Name *"
                    placeholder="Enter your full name"
                    icon={<TbUserCircle className="text-[18px]" />}
                    value={form.fullName}
                    onChange={(v) => updateField("fullName", v)}
                  />

                  {/* Phone */}
                  <Field
                    label="Phone Number (Whatsapp) *"
                    placeholder="+974 XXXX XXXX"
                    icon={<TbPhone className="text-[18px]" />}
                    value={form.phone}
                    onChange={(v) => updateField("phone", v)}
                  />

                  {/* Email */}
                  <Field
                    label="Email Address *"
                    placeholder="Enter your email address"
                    icon={<TbMail className="text-[18px]" />}
                    className="lg:col-span-1"
                    value={form.email}
                    onChange={(v) => updateField("email", v)}
                  />

                  {/* Service type */}
                  <SelectField
                    label="Service Type"
                    placeholder="Select a service"
                    icon={<TbApps className="text-[18px]" />}
                    value={form.service}
                    onChange={(v) => updateField("service", v)}
                    options={[
                      "Corporate & Commercial",
                      "Criminal Defense",
                      "Civil Litigation",
                      "Real Estate",
                      "Labour & Employment",
                      "Family & Personal Status",
                    ]}
                  />
                </div>

                {/* Message */}
                <div className="mt-4">
                  <label className="mb-1 block text-[13px] text-[#5f6a77]">
                    Message
                  </label>
                  <div className="relative">
                    <span className="pointer-events-none absolute left-3 top-3 inline-flex h-5 w-5 items-center justify-center text-[#a5acb5]">
                      <TbMessage2 className="text-[18px]" />
                    </span>
                    <textarea
                      rows={6}
                      value={form.message}
                      onChange={(e) => updateField("message", e.target.value)}
                      className="w-full rounded-xl border border-black/10 bg-white px-10 py-3 text-[14px] text-[#1f2937] outline-none ring-0 placeholder:text-[#9aa2ad] focus:border-black/20"
                      placeholder="Please Subscribe Your legal needs in detail..."
                    />
                  </div>
                </div>

                {/* Submit */}
                <div className="mt-6">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="flex w-full items-center justify-center gap-2 rounded-xl px-6 py-4 font-semibold text-white shadow-[0_18px_38px_rgba(198,161,91,.35)] transition-all duration-200 hover:scale-[1.01] hover:shadow-[0_22px_48px_rgba(198,161,91,.45)] disabled:opacity-70"
                    style={{
                      background: `linear-gradient(180deg, ${goldA}, ${goldB})`,
                    }}
                  >
                    <TbSend className="text-[18px]" />
                    {submitting ? "Sending..." : "Send Request"}
                  </button>
                </div>
              </div>
            </form>
          </div>

          {/* Right — Sidebar */}
          <div className="lg:col-span-4">
            {/* Info glass card */}
            <div
              className="rounded-3xl p-6 text-white shadow-[0_28px_70px_rgba(0,0,0,.28)] ring-1 ring-white/10"
              style={{
                background:
                  "linear-gradient(180deg, #2f3439 0%, #7b6d58 100%)",
              }}
            >
              <h4 className="font-semibold tracking-wide">
                AL KHALDI
              </h4>
              <div className="mt-1 text-[12.5px] text-white/80">
                Law Firm and Legal Consultations
              </div>

              {/* Address */}
              <SidebarBlock
                icon={<TbMapPin className="text-[18px]" />}
                title="Office Address"
              >
                Street 150, Al Rayyan, Building No. 143, Area 22, Fenel Bin Mahmoud, 3rd Floor
              </SidebarBlock>

              {/* Phone */}
              <SidebarBlock
                icon={<TbPhoneCall className="text-[18px]" />}
                title="Phone Number"
              >
                <div>+974 6816 4000</div>
                <div>+974 4009 8889</div>
              </SidebarBlock>

              {/* Email */}
              <SidebarBlock
                icon={<TbMail className="text-[18px]" />}
                title="Email Address"
              >
                {email}
              </SidebarBlock>

              {/* Hours */}
              <SidebarBlock
                icon={<TbClockHour4 className="text-[18px]" />}
                title="Business Hour"
              >
                <div className="grid grid-cols-2 gap-x-4 text-[13px]">
                  <div className="text-white/80">Sunday -</div>
                  <div>8:00 AM - 8:00</div>

                  <div className="text-white/80">Thursday:</div>
                  <div>PM</div>

                  <div className="text-white/80">Friday:</div>
                  <div>2:00 PM - 6:00 PM</div>

                  <div className="text-white/80">Saturday:</div>
                  <div>Closed</div>
                </div>
              </SidebarBlock>
            </div>

            {/* Quick Contact */}
            <div className="mt-4 rounded-3xl bg-white p-4 shadow-[0_14px_34px_rgba(0,0,0,.10)] ring-1 ring-black/10">
              <div className="mb-2 text-[16px] font-semibold text-[#2b3441]">
                Quick Contact
              </div>
              <ul className="space-y-2">
                <QuickItem 
                  icon={<TbPhoneCall />} 
                  label="Call Now" 
                  onClick={handleCallNow}
                />
                <QuickItem 
                  icon={<TbMail />} 
                  label="Send Email" 
                  onClick={handleSendEmail}
                />
                <QuickItem 
                  icon={<TbMessage2 />} 
                  label="Whatsapp Chat" 
                  onClick={handleWhatsappChat}
                />
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Small subcomponents ---------- */

function Field({ label, placeholder, icon, className = "", value, onChange }) {
  return (
    <div className={className}>
      <label className="mb-1 block text-[13px] text-[#5f6a77]">{label}</label>
      <div className="relative">
        <span className="pointer-events-none absolute left-3 top-3 inline-flex h-5 w-5 items-center justify-center text-[#a5acb5]">
          {icon}
        </span>
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="w-full rounded-xl border border-black/10 bg-white px-10 py-3 text-[14px] text-[#1f2937] outline-none transition-all duration-200 placeholder:text-[#9aa2ad] focus:border-black/20 focus:shadow-[0_0_0_3px_rgba(198,161,91,.1)]"
        />
      </div>
    </div>
  );
}

function SelectField({ label, placeholder, icon, options = [], value, onChange }) {
  return (
    <div>
      <label className="mb-1 block text-[13px] text-[#5f6a77]">{label}</label>
      <div className="relative">
        <span className="pointer-events-none absolute left-3 top-3 inline-flex h-5 w-5 items-center justify-center text-[#a5acb5]">
          {icon}
        </span>
        <select
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full appearance-none rounded-xl border border-black/10 bg-white px-10 py-3 text-[14px] text-[#1f2937] outline-none transition-all duration-200 focus:border-black/20 focus:shadow-[0_0_0_3px_rgba(198,161,91,.1)]"
        >
          <option value="" disabled>
            {placeholder}
          </option>
          {options.map((o) => (
            <option key={o} value={o}>
              {o}
            </option>
          ))}
        </select>
        {/* Caret */}
        <span className="pointer-events-none absolute right-3 top-3 text-[#a5acb5]">
          ▾
        </span>
      </div>
    </div>
  );
}

function SidebarBlock({ icon, title, children }) {
  return (
    <div className="mt-5 rounded-2xl bg-white/5 p-4 ring-1 ring-white/10 transition-all duration-200 hover:bg-white/10">
      <div className="mb-2 flex items-center gap-2">
        <span className="inline-flex h-7 w-7 items-center justify-center rounded-md bg-white/10">
          {icon}
        </span>
        <div className="text-[14px] font-semibold">{title}</div>
      </div>
      <div className="text-[13px] leading-6 text-white/85">{children}</div>
    </div>
  );
}

function QuickItem({ icon, label, onClick }) {
  return (
    <li 
      onClick={onClick}
      className="flex items-center gap-3 rounded-2xl border border-black/10 bg-white px-4 py-3 text-[#2b3441] transition-all duration-200 cursor-pointer hover:bg-gray-50 hover:shadow-[0_8px_25px_rgba(0,0,0,.08)] hover:border-black/20 hover:translate-y-[-2px] active:translate-y-0"
    >
      <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#f4f5f7] ring-1 ring-black/10 text-[#6f7a86] transition-all duration-200 group-hover:bg-[#e5e7eb]">
        {icon}
      </span>
      <span className="text-[14px] font-medium">{label}</span>
    </li>
  );
}