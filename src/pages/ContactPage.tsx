import React, { useState } from 'react';
import { useShop } from '../context/ShopContext';
import { 
  Mail, 
  Phone, 
  MapPin, 
  MessageCircle, 
  Send, 
  ChevronDown, 
  ChevronUp, 
  HelpCircle, 
  Sparkles, 
  Check 
} from 'lucide-react';

export const ContactPage: React.FC = () => {
  const { addToast } = useShop();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('Product Inquiry');
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const faqs = [
    {
      question: 'What makes handmade cold-process soaps better than commercial soaps?',
      answer: 'Commercial beauty bars are mass-produced with synthetic detergents (surfactants) and chemical hardeners, while extracting the natural glycerin to sell in high-end lotions. Glowistryy cold-process soaps retain 100% of their skin-softening botanical glycerin, yielding a richer, moisturising bar with zero artificial sulfates, parabens, or phthalates.'
    },
    {
      question: 'How long does one bar of Glowistryy soap last?',
      answer: 'Our 100g – 125g bars typically last 3 to 4 weeks with daily full-body use. Because our bars cure for a full 30 to 45 days, they are significantly harder and longer-lasting than commercial melt-and-pour soaps. Using a slotted or draining wooden soap dish will further maximize longevity.'
    },
    {
      question: 'Are Glowistryy soaps safe for sensitive or acne-prone skin?',
      answer: 'Absolutely! Formulations like our Tea Tree & Activated Charcoal and Turmeric & Raw Honey bars are specifically designed with antibacterial, soothing botanical extracts to balance oil without drying. For sensitive or dry skin, our Rose Glow and Lavender Calm bars offer ultra-gentle, soothing moisture.'
    },
    {
      question: 'Do you ship pan-India, and what are the delivery timelines?',
      answer: 'Yes! We ship across all 28 states and Union Territories in India. Orders are hand-packed within 24 hours and delivered in 2 to 4 business days for metro cities, and 4 to 6 days for other regions. Free shipping is automatically applied on all orders above ₹499.'
    },
    {
      question: 'What is the shelf life of these botanical soaps?',
      answer: 'Because we use pure cold-pressed plant oils and natural vitamin E, our soaps maintain optimal fragrance and moisturizing potency for 18 months from the date of manufacture. Store unused bars in a cool, dry area away from direct sunlight.'
    },
    {
      question: 'Do you offer customized hampers for weddings or corporate events?',
      answer: 'Yes! We craft bespoke gift boxes with custom botanical ribbon packaging, personalized greeting wax-seal notes, and curated soap assortments. Reach out to us via WhatsApp or care@glowistryy.com for custom hampers.'
    }
  ];

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      setName('');
      setEmail('');
      setMessage('');
      addToast('Message Sent! 🌿', 'Our concierge team will respond within 12 hours.', 'success');
    }, 800);
  };

  const handleWhatsAppChat = () => {
    addToast('Opening WhatsApp Chat...', 'Connecting you with Glowistryy Care.', 'info');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-16 space-y-16">
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <span className="text-xs uppercase tracking-widest font-semibold text-[#5B785D] px-3 py-1 bg-[#EBF2EC] rounded-full inline-block">
          We&apos;d Love to Hear from You
        </span>
        <h1 className="font-serif text-3xl sm:text-5xl font-medium text-[#2D2A26]">
          Get in Touch
        </h1>
        <p className="text-xs sm:text-base text-[#786D62] leading-relaxed">
          Have a question about our cold-process methods, need help choosing a soap for your skin type, or want custom gifting hampers?
        </p>
      </div>

      {/* Main Grid: Contact Info + Interactive Form */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Contact Cards */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-[#FFFFFF] p-6 sm:p-8 rounded-3xl border border-[#EFE8DE] shadow-sm space-y-6">
            <h2 className="font-serif text-xl font-semibold text-[#2D2A26]">
              Customer Concierge
            </h2>

            <div className="space-y-4 text-xs text-[#5A5148]">
              {/* WhatsApp & Phone */}
              <div className="flex items-start gap-4 p-3.5 bg-[#FAF7F2] rounded-2xl border border-[#EAE2D7]">
                <div className="w-10 h-10 rounded-xl bg-[#EBF2EC] text-[#3D5A40] flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <span className="font-bold text-[#2D2A26] block">Phone & WhatsApp Support</span>
                  <p className="text-[#6B635B] mt-0.5">+91 98201 45678</p>
                  <p className="text-[11px] text-[#8C8277]">Mon - Sat: 9:00 AM – 7:00 PM IST</p>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-start gap-4 p-3.5 bg-[#FAF7F2] rounded-2xl border border-[#EAE2D7]">
                <div className="w-10 h-10 rounded-xl bg-[#FDF0EE] text-[#9E4B4B] flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <span className="font-bold text-[#2D2A26] block">Email Inquiries</span>
                  <p className="text-[#6B635B] mt-0.5">care@glowistryy.com</p>
                  <p className="text-[11px] text-[#8C8277]">Replies within 12 business hours</p>
                </div>
              </div>

              {/* Studio Address */}
              <div className="flex items-start gap-4 p-3.5 bg-[#FAF7F2] rounded-2xl border border-[#EAE2D7]">
                <div className="w-10 h-10 rounded-xl bg-[#FBF4E8] text-[#8C642A] flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <span className="font-bold text-[#2D2A26] block">Artisanal Studio</span>
                  <p className="text-[#6B635B] mt-0.5">
                    Glowistryy Botanicals Studio, 100 Feet Road, Indiranagar, Bengaluru, Karnataka 560038
                  </p>
                </div>
              </div>
            </div>

            {/* Direct WhatsApp Action */}
            <button
              onClick={handleWhatsAppChat}
              className="w-full py-3.5 px-6 rounded-full bg-[#3D5A40] hover:bg-[#2F4632] text-[#FAF7F2] font-semibold text-xs flex items-center justify-center gap-2 shadow-md transition-all"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Chat Directly on WhatsApp</span>
            </button>
          </div>
        </div>

        {/* Right Column: Interactive Contact Form */}
        <div className="lg:col-span-7 bg-[#FFFFFF] p-6 sm:p-8 rounded-3xl border border-[#EFE8DE] shadow-sm space-y-6">
          <div className="pb-4 border-b border-[#F0EAE1]">
            <h2 className="font-serif text-xl font-semibold text-[#2D2A26]">
              Send Us a Message
            </h2>
            <p className="text-xs text-[#786D62] mt-0.5">
              Fill out the details below and our skincare team will assist you promptly.
            </p>
          </div>

          <form onSubmit={handleContactSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-[#423C36] uppercase tracking-wider mb-1.5">
                  Your Name *
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Radhika Sharma"
                  className="w-full bg-[#FAF7F2] border border-[#E0D5C7] rounded-xl px-3.5 py-2.5 text-xs text-[#2D2A26] focus:outline-none focus:border-[#2D2A26]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#423C36] uppercase tracking-wider mb-1.5">
                  Email Address *
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="radhika@example.com"
                  className="w-full bg-[#FAF7F2] border border-[#E0D5C7] rounded-xl px-3.5 py-2.5 text-xs text-[#2D2A26] focus:outline-none focus:border-[#2D2A26]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#423C36] uppercase tracking-wider mb-1.5">
                Topic / Subject
              </label>
              <select
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className="w-full bg-[#FAF7F2] border border-[#E0D5C7] rounded-xl px-3.5 py-2.5 text-xs text-[#2D2A26] focus:outline-none focus:border-[#2D2A26]"
              >
                <option value="Product Inquiry">Product & Ingredient Inquiry</option>
                <option value="Order & Tracking">Order & Tracking Assistance</option>
                <option value="Custom Gifting">Wedding & Corporate Gifting Hampers</option>
                <option value="Feedback">Feedback & Suggestions</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#423C36] uppercase tracking-wider mb-1.5">
                Your Message *
              </label>
              <textarea
                required
                rows={5}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Let us know how we can help you..."
                className="w-full bg-[#FAF7F2] border border-[#E0D5C7] rounded-xl p-3.5 text-xs text-[#2D2A26] focus:outline-none focus:border-[#2D2A26] resize-none"
              />
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-[#2D2A26] hover:bg-[#403B34] disabled:bg-[#8C8277] text-[#FAF7F2] font-semibold text-xs shadow-md transition-all flex items-center justify-center gap-2"
            >
              {isSubmitting ? (
                <span>Sending...</span>
              ) : (
                <>
                  <Send className="w-4 h-4" />
                  <span>Send Message</span>
                </>
              )}
            </button>
          </form>
        </div>
      </div>

      {/* Frequently Asked Questions Accordion */}
      <div className="bg-[#FAF7F2] rounded-[3rem] p-8 sm:p-14 border border-[#EAE2D7] space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="text-xs uppercase tracking-widest font-semibold text-[#5B785D]">
            Got Questions?
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#2D2A26]">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="max-w-3xl mx-auto space-y-3">
          {faqs.map((faq, idx) => (
            <div
              key={idx}
              className="bg-[#FFFFFF] rounded-2xl border border-[#EFE8DE] overflow-hidden shadow-sm transition-all"
            >
              <button
                onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                className="w-full p-5 text-left font-serif text-sm sm:text-base font-semibold text-[#2D2A26] flex items-center justify-between gap-4"
              >
                <span>{faq.question}</span>
                {openFaq === idx ? (
                  <ChevronUp className="w-4 h-4 text-[#8E7864] shrink-0" />
                ) : (
                  <ChevronDown className="w-4 h-4 text-[#8E7864] shrink-0" />
                )}
              </button>

              {openFaq === idx && (
                <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-[#5A5148] leading-relaxed border-t border-[#F4EFEA]">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
