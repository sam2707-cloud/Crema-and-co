import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle2, MessageCircle, ExternalLink, Calendar, Users, Coffee, Instagram, Facebook } from 'lucide-react';

export const ContactSection: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    guests: '2',
    date: '',
    time: '16:00',
    notes: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-20 md:py-28 bg-[#FAF6F0] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#92C4DD]">
            <MapPin className="w-3.5 h-3.5" />
            <span>Visit Us in Gulshan</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-[#16425B] tracking-tight">
            Find Your Way to Crema & Co.
          </h2>
          <p className="text-sm sm:text-base text-[#6B5A50]">
            Level 3, Hena Suvastu Skyline, 55 Gulshan Avenue, Dhaka, Bangladesh.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          {/* Left Column: Location & Hours details & Map */}
          <div className="lg:col-span-6 space-y-6">
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E8E0D5] shadow-xs space-y-6">
              {/* Address Card */}
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-[#EBF4F9] text-[#16425B] flex items-center justify-center shrink-0">
                  <MapPin className="w-6 h-6 text-[#92C4DD]" />
                </div>
                <div>
                  <h3 className="font-serif text-xl font-bold text-[#16425B]">
                    Crema & Co.
                  </h3>
                  <p className="text-sm text-[#4A3D36] font-medium mt-1">
                    Level 3, Hena Suvastu Skyline
                  </p>
                  <p className="text-xs sm:text-sm text-[#6F6057]">
                    55 Gulshan Avenue, Gulshan-1 / Gulshan-2, Dhaka, Bangladesh
                  </p>
                  <div className="mt-3">
                    <a
                      id="contact-get-directions-link"
                      href="https://maps.google.com/?q=Hena+Suvastu+Skyline+55+Gulshan+Avenue+Dhaka"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-[#16425B] hover:text-[#0E2E40] bg-[#EBF4F9] px-3.5 py-1.5 rounded-lg transition-colors"
                    >
                      <span>Get Directions on Google Maps</span>
                      <ExternalLink className="w-3.5 h-3.5 text-[#92C4DD]" />
                    </a>
                  </div>
                </div>
              </div>

              {/* Hours Card */}
              <div className="flex items-start gap-4 pt-4 border-t border-[#F2ECE1]">
                <div className="w-12 h-12 rounded-2xl bg-[#EBF4F9] text-[#16425B] flex items-center justify-center shrink-0">
                  <Clock className="w-6 h-6 text-[#92C4DD]" />
                </div>
                <div className="space-y-1">
                  <h4 className="font-serif text-lg font-bold text-[#16425B]">Opening Hours</h4>
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                    <span className="text-xs sm:text-sm font-semibold text-[#16425B]">Open Everyday</span>
                  </div>
                  <p className="text-xs sm:text-sm text-[#6F6057]">
                    Monday – Sunday: <strong>8:00 AM – 11:30 PM</strong>
                  </p>
                  <p className="text-[11px] text-[#8C7D75]">
                    Fresh bakery bakes and specialty coffee served all day.
                  </p>
                </div>
              </div>

              {/* Phone & WhatsApp Card */}
              <div className="flex items-start gap-4 pt-4 border-t border-[#F2ECE1]">
                <div className="w-12 h-12 rounded-2xl bg-[#EBF4F9] text-[#16425B] flex items-center justify-center shrink-0">
                  <Phone className="w-6 h-6 text-[#92C4DD]" />
                </div>
                <div className="space-y-1">
                  <h4 className="font-serif text-lg font-bold text-[#16425B]">Contact & Inquiries</h4>
                  <p className="text-xs sm:text-sm text-[#4A3D36]">
                    Direct: <a href="tel:+8801711000000" className="font-semibold text-[#16425B] hover:underline">+880 1711-000000</a>
                  </p>
                  <div className="pt-2 flex flex-wrap gap-2">
                    <a
                      id="contact-instagram-btn"
                      href="https://www.instagram.com/crema_andco?igsi=dTNudjhicXI0c2tl"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#E1306C]/10 text-[#C13584] text-xs font-semibold hover:bg-[#E1306C]/20 transition-colors"
                      title="Follow Crema & Co. on Instagram"
                    >
                      <Instagram className="w-3.5 h-3.5 text-[#E1306C]" />
                      <span>@crema_andco</span>
                    </a>
                    <a
                      id="contact-facebook-btn"
                      href="https://www.facebook.com/share/1AnYRH5B3d/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#1877F2]/10 text-[#1877F2] text-xs font-semibold hover:bg-[#1877F2]/20 transition-colors"
                      title="Visit Crema & Co. on Facebook"
                    >
                      <Facebook className="w-3.5 h-3.5 text-[#1877F2]" />
                      <span>Facebook</span>
                    </a>
                    <a
                      id="whatsapp-chat-btn"
                      href="https://wa.me/8801711000000?text=Hello%20Crema%20%26%20Co.%20I%20would%20like%20to%20inquire%20about%20a%20table%20or%20takeaway."
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#25D366]/15 text-[#128C7E] text-xs font-semibold hover:bg-[#25D366]/25 transition-colors"
                      title="Chat with Crema & Co. on WhatsApp"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      <span>WhatsApp</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Map Preview Card */}
            <div className="bg-white rounded-3xl overflow-hidden border border-[#E8E0D5] shadow-xs relative h-56 sm:h-64">
              <iframe
                title="Crema & Co. Gulshan Avenue Location Map"
                src="https://maps.google.com/maps?q=Hena+Suvastu+Skyline+55+Gulshan+Avenue+Dhaka&t=&z=16&ie=UTF8&iwloc=&output=embed"
                className="w-full h-full border-0"
                loading="lazy"
              />
              <div className="absolute top-3 left-3 bg-white/95 backdrop-blur-md px-3 py-1.5 rounded-xl border border-[#E8E0D5] text-xs font-bold text-[#16425B] shadow-xs flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-[#92C4DD]" />
                <span>55 Gulshan Avenue (Level 3)</span>
              </div>
            </div>
          </div>

          {/* Right Column: Table Reservation & Event Form */}
          <div className="lg:col-span-6">
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E8E0D5] shadow-xs">
              <div className="space-y-2 mb-6">
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#92C4DD]">
                  Reservations & Inquiries
                </span>
                <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#16425B]">
                  Reserve a Table or Place an Order
                </h3>
                <p className="text-xs sm:text-sm text-[#6F6057]">
                  Planning a coffee meeting, birthday treat, or group study session? Send us your details.
                </p>
              </div>

              {submitted ? (
                <div className="py-12 text-center space-y-4 animate-in zoom-in-95 duration-200">
                  <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h4 className="font-serif text-2xl font-bold text-[#16425B]">
                    Reservation Inquiry Received!
                  </h4>
                  <p className="text-xs sm:text-sm text-[#5C4E46] max-w-md mx-auto">
                    Thank you, <strong>{formData.name}</strong>. Our team at Level 3 Hena Suvastu Skyline will confirm your visit shortly via phone/WhatsApp.
                  </p>
                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({
                        name: '',
                        phone: '',
                        email: '',
                        guests: '2',
                        date: '',
                        time: '16:00',
                        notes: '',
                      });
                    }}
                    className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#16425B] text-white text-xs font-medium hover:bg-[#0E2E40]"
                  >
                    Submit Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-[#16425B] mb-1">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Somoy Ahmed"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full px-3.5 py-2.5 text-sm rounded-xl bg-[#FAF8F5] border border-[#E8E0D5] focus:outline-none focus:ring-2 focus:ring-[#92C4DD] text-[#2D2520]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#16425B] mb-1">
                        Phone / WhatsApp Number *
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="e.g. +880 17XXXXXXXX"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full px-3.5 py-2.5 text-sm rounded-xl bg-[#FAF8F5] border border-[#E8E0D5] focus:outline-none focus:ring-2 focus:ring-[#92C4DD] text-[#2D2520]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-[#16425B] mb-1">
                        Guests
                      </label>
                      <select
                        value={formData.guests}
                        onChange={(e) => setFormData({ ...formData, guests: e.target.value })}
                        className="w-full px-3.5 py-2.5 text-sm rounded-xl bg-[#FAF8F5] border border-[#E8E0D5] focus:outline-none focus:ring-2 focus:ring-[#92C4DD] text-[#2D2520]"
                      >
                        <option value="1">1 Person</option>
                        <option value="2">2 People</option>
                        <option value="3-4">3-4 People</option>
                        <option value="5-8">5-8 People</option>
                        <option value="8+">8+ People (Group)</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#16425B] mb-1">
                        Date
                      </label>
                      <input
                        type="date"
                        value={formData.date}
                        onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                        className="w-full px-3.5 py-2.5 text-sm rounded-xl bg-[#FAF8F5] border border-[#E8E0D5] focus:outline-none focus:ring-2 focus:ring-[#92C4DD] text-[#2D2520]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#16425B] mb-1">
                        Preferred Time
                      </label>
                      <select
                        value={formData.time}
                        onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                        className="w-full px-3.5 py-2.5 text-sm rounded-xl bg-[#FAF8F5] border border-[#E8E0D5] focus:outline-none focus:ring-2 focus:ring-[#92C4DD] text-[#2D2520]"
                      >
                        <option value="09:00">9:00 AM (Morning)</option>
                        <option value="12:00">12:00 PM (Noon)</option>
                        <option value="15:00">3:00 PM (Afternoon)</option>
                        <option value="17:00">5:00 PM (Evening)</option>
                        <option value="19:00">7:00 PM (Dinner / Coffee)</option>
                        <option value="21:00">9:00 PM (Late Night)</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#16425B] mb-1">
                      Notes or Dietary Preferences (Optional)
                    </label>
                    <textarea
                      rows={3}
                      placeholder="Special requests, favorite bakes (e.g. Biscoff Cheesecake, Red Velvet Brownies), or seating notes..."
                      value={formData.notes}
                      onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                      className="w-full px-3.5 py-2.5 text-sm rounded-xl bg-[#FAF8F5] border border-[#E8E0D5] focus:outline-none focus:ring-2 focus:ring-[#92C4DD] text-[#2D2520]"
                    />
                  </div>

                  <button
                    id="contact-submit-reservation-btn"
                    type="submit"
                    className="w-full flex items-center justify-center gap-2 py-3.5 px-6 rounded-2xl bg-[#16425B] hover:bg-[#0E2E40] text-white font-medium text-sm shadow-xs transition-all hover:scale-[1.01] cursor-pointer"
                  >
                    <Send className="w-4 h-4 text-[#92C4DD]" />
                    <span>Send Reservation Request</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
