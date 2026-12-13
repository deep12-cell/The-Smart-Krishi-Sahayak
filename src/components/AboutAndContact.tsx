import React, { useState } from "react";
import { CheckCircle2, Mail, MapPin, Pencil, Phone, Send } from "lucide-react";
import {
  getCropById,
  Language,
  SAMPLE_TEST_CASES,
  SUPPORTED_CROPS,
} from "../data/cropKnowledge";
import { TRANSLATIONS } from "../data/translations";
import { SafeImage } from "./CropIcons";

export function AboutAndContact({ language }: { language: Language }) {
  const t = TRANSLATIONS[language].about;

  // Editable placeholder contact details for demonstration
  const [helpline, setHelpline] = useState(t.contactDetails.helplineValue);
  const [email, setEmail] = useState(t.contactDetails.emailValue);
  const [center, setCenter] = useState(t.contactDetails.centerValue);

  // Inquiry form state
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [crop, setCrop] = useState<string>("wheat");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !contact.trim() || !message.trim()) {
      setFormError(
        language === "hi"
          ? "कृपया नाम, संपर्क और संदेश सभी आवश्यक फ़ील्ड भरें।"
          : "Please complete your name, phone or email, and message."
      );
      return;
    }
    setFormError(null);
    setSubmitted(true);
    setName("");
    setContact("");
    setMessage("");
  };

  return (
    <section id="about" className="py-16 md:py-20 bg-[#FAFCF8] scroll-mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* About Overview Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-between space-y-6">
            <div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-[#142617]">
                {t.sectionTitle}
              </h2>
              <p className="mt-3 text-base text-[#425545] leading-relaxed">
                {t.sectionSubtitle}
              </p>
            </div>

            <div className="space-y-5">
              <div>
                <h3 className="text-base font-bold text-[#166534]">
                  01. {t.whatIsTitle}
                </h3>
                <p className="mt-1.5 text-sm text-[#394D3C] leading-relaxed">
                  {t.whatIsBody}
                </p>
              </div>

              <div>
                <h3 className="text-base font-bold text-[#166534]">
                  02. {t.howHelpsTitle}
                </h3>
                <p className="mt-1.5 text-sm text-[#394D3C] leading-relaxed">
                  {t.howHelpsBody}
                </p>
              </div>

              <div>
                <h3 className="text-base font-bold text-[#166534]">
                  03. {t.futureTitle}
                </h3>
                <ul className="mt-2 space-y-1.5 text-sm text-[#394D3C] list-disc pl-4 leading-relaxed">
                  {t.futurePoints.map((pt, i) => (
                    <li key={i}>{pt}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="h-full min-h-[340px] rounded-xl overflow-hidden border border-[#DCE8D9] bg-white">
              <SafeImage
                src="/src/assets/images/farmer_field_guidance_1797137335849.jpg"
                alt={
                  language === "hi"
                    ? "खेत में फसल की पत्तियों की जाँच करते किसान"
                    : "Farmer inspecting healthy green crop leaves in morning sunlight"
                }
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Sample Test Cases Table (Student Innovation Demonstration) */}
        <div className="p-6 sm:p-8 rounded-xl bg-white border border-[#DCE8D9]">
          <div className="max-w-3xl mb-6">
            <h3 className="text-xl font-bold text-[#142617]">{t.testCasesTitle}</h3>
            <p className="mt-1.5 text-sm text-[#425545]">{t.testCasesSubtitle}</p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-[#DCE8D9] text-xs text-[#546857]">
                  <th className="py-3 pr-4 font-semibold">ID</th>
                  <th className="py-3 pr-4 font-semibold">
                    {language === "hi" ? "फसल" : "Crop"}
                  </th>
                  <th className="py-3 pr-4 font-semibold">
                    {language === "hi" ? "परीक्षण परिदृश्य" : "Test Scenario"}
                  </th>
                  <th className="py-3 pr-4 font-semibold">
                    {language === "hi" ? "अपेक्षित वर्ग" : "Expected Result"}
                  </th>
                  <th className="py-3 font-semibold">
                    {language === "hi" ? "सत्यापन जाँच" : "Verification Criteria"}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#ECF3EB]">
                {SAMPLE_TEST_CASES.map((tc) => {
                  const cropInfo = getCropById(tc.cropId);
                  return (
                    <tr key={tc.id} className="align-top">
                      <td className="py-3.5 pr-4 font-mono tabular-nums text-xs font-semibold text-[#166534] whitespace-nowrap">
                        {tc.id}
                      </td>
                      <td className="py-3.5 pr-4 font-semibold text-[#142617] whitespace-nowrap">
                        {cropInfo?.name[language]}
                      </td>
                      <td className="py-3.5 pr-4 text-[#394D3C] min-w-[220px]">
                        {tc.scenario[language]}
                      </td>
                      <td className="py-3.5 pr-4 text-[#142617] font-medium min-w-[170px]">
                        {tc.expectedClass[language]}
                      </td>
                      <td className="py-3.5 text-[#4C6150] min-w-[200px]">
                        {tc.validationCheck[language]}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Contact Section with Editable Placeholder Details */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 p-6 sm:p-7 rounded-xl bg-[#FEF9E7] border border-[#EED991] space-y-5">
            <div>
              <h3 className="text-xl font-bold text-[#142617]">{t.contactTitle}</h3>
              <p className="mt-1.5 text-sm text-[#5C4304] leading-relaxed">
                {t.contactSubtitle}
              </p>
              <p className="mt-2 text-xs text-[#725614] inline-flex items-center gap-1.5">
                <Pencil className="w-3.5 h-3.5 shrink-0" />
                <span>{t.contactDetails.editHint}</span>
              </p>
            </div>

            <div className="space-y-4">
              <div>
                <label className="flex items-center gap-1.5 text-xs font-semibold text-[#5C4304] mb-1">
                  <Phone className="w-3.5 h-3.5" />
                  <span>{t.contactDetails.helplineLabel}</span>
                </label>
                <input
                  type="text"
                  value={helpline}
                  onChange={(e) => setHelpline(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg bg-white border border-[#E6CE82] text-sm text-[#17291A] focus:outline-none focus:border-[#166534]"
                />
              </div>

              <div>
                <label className="flex items-center gap-1.5 text-xs font-semibold text-[#5C4304] mb-1">
                  <Mail className="w-3.5 h-3.5" />
                  <span>{t.contactDetails.emailLabel}</span>
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg bg-white border border-[#E6CE82] text-sm text-[#17291A] focus:outline-none focus:border-[#166534]"
                />
              </div>

              <div>
                <label className="flex items-center gap-1.5 text-xs font-semibold text-[#5C4304] mb-1">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>{t.contactDetails.centerLabel}</span>
                </label>
                <input
                  type="text"
                  value={center}
                  onChange={(e) => setCenter(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg bg-white border border-[#E6CE82] text-sm text-[#17291A] focus:outline-none focus:border-[#166534]"
                />
              </div>
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            className="lg:col-span-7 p-6 sm:p-7 rounded-xl bg-white border border-[#DCE8D9] space-y-4"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-[#394D3C] mb-1.5">
                  {t.contactForm.name}
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={language === "hi" ? "जैसे: राजेश कुमार" : "e.g. Rajesh Kumar"}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-[#DCE8D9] bg-[#FAFCF8] text-sm text-[#142617] focus:outline-none focus:border-[#166534]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#394D3C] mb-1.5">
                  {t.contactForm.phone}
                </label>
                <input
                  type="text"
                  value={contact}
                  onChange={(e) => setContact(e.target.value)}
                  placeholder="+91 98XXX XXXXX"
                  className="w-full px-3.5 py-2.5 rounded-lg border border-[#DCE8D9] bg-[#FAFCF8] text-sm text-[#142617] focus:outline-none focus:border-[#166534]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#394D3C] mb-1.5">
                {t.contactForm.crop}
              </label>
              <select
                value={crop}
                onChange={(e) => setCrop(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-lg border border-[#DCE8D9] bg-[#FAFCF8] text-sm text-[#142617] focus:outline-none focus:border-[#166534]"
              >
                {SUPPORTED_CROPS.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name[language]}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#394D3C] mb-1.5">
                {t.contactForm.message}
              </label>
              <textarea
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder={
                  language === "hi"
                    ? "अपनी फसल या सुझाव के बारे में लिखें..."
                    : "Share your farming question or feedback..."
                }
                className="w-full px-3.5 py-2.5 rounded-lg border border-[#DCE8D9] bg-[#FAFCF8] text-sm text-[#142617] focus:outline-none focus:border-[#166534]"
              />
            </div>

            {formError && (
              <p role="alert" className="text-xs text-red-700 font-medium">
                {formError}
              </p>
            )}

            {submitted && (
              <div className="flex items-center gap-2 p-3 rounded-lg bg-[#ECF5EC] border border-[#C6DEC5] text-xs font-medium text-[#14532D]">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>{t.contactForm.submittedMsg}</span>
              </div>
            )}

            <button
              type="submit"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#166534] text-white text-sm font-semibold hover:bg-[#14532D] transition-colors cursor-pointer whitespace-nowrap"
            >
              <Send className="w-4 h-4" />
              <span>{t.contactForm.submit}</span>
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
