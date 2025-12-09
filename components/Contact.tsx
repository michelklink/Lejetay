import React, { useState } from 'react';
import { Mail, Phone, MessageSquare, Send, User } from 'lucide-react';
import { SectionId } from '../types';

const Contact: React.FC = () => {
  const [formStatus, setFormStatus] = useState<'idle' | 'submitting' | 'success'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormStatus('submitting');
    // Simulate API call
    setTimeout(() => {
      setFormStatus('success');
      // Reset after 3 seconds
      setTimeout(() => setFormStatus('idle'), 3000);
    }, 1000);
  };

  return (
    <section id={SectionId.CONTACT} className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Contact & Boeken</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Heb je interesse in een week of heb je specifieke vragen? Neem contact met ons op.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Contact Info Card */}
          <div className="bg-sky-50 rounded-2xl p-8 border border-sky-100 h-fit">
            <h3 className="text-xl font-bold text-gray-900 mb-6">Contactgegevens</h3>
            <div className="space-y-6">
              
              <div className="flex items-start gap-4">
                <div className="p-3 bg-white rounded-full shadow-sm text-primary">
                  <User size={20} />
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-500 mb-1">Eigenaar</p>
                  <p className="text-gray-900 font-semibold">
                    Fam. Klink
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-3 bg-white rounded-full shadow-sm text-primary">
                  <Mail size={20} />
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-500 mb-1">E-mail</p>
                  <a href="mailto:Lejetay@hotmail.com" className="text-gray-900 font-semibold hover:text-primary transition-colors">
                    Lejetay@hotmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-3 bg-white rounded-full shadow-sm text-primary">
                  <Phone size={20} />
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-500 mb-1">Telefoon</p>
                  <a href="tel:+31653189455" className="text-gray-900 font-semibold hover:text-primary transition-colors">
                    +31 6 5318 9455
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-3 bg-white rounded-full shadow-sm text-primary">
                  <MessageSquare size={20} />
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-500 mb-1">Vermeld bij aanvraag</p>
                  <ul className="text-sm text-gray-700 list-disc list-inside space-y-1 mt-1">
                    <li>Gewenste periode</li>
                    <li>Aantal personen (volw/kind)</li>
                    <li>Speciale wensen</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="bg-white rounded-2xl p-8 shadow-xl border border-gray-100">
             {formStatus === 'success' ? (
               <div className="h-full flex flex-col items-center justify-center text-center py-12">
                 <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-4">
                   <Send size={32} />
                 </div>
                 <h3 className="text-2xl font-bold text-gray-900 mb-2">Bericht verzonden!</h3>
                 <p className="text-gray-600">We nemen zo snel mogelijk contact met je op.</p>
               </div>
             ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">Naam</label>
                    <input
                      type="text"
                      id="name"
                      required
                      className="w-full rounded-lg border-gray-300 border px-4 py-2.5 focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all outline-none"
                      placeholder="Uw naam"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">E-mail</label>
                    <input
                      type="email"
                      id="email"
                      required
                      className="w-full rounded-lg border-gray-300 border px-4 py-2.5 focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all outline-none"
                      placeholder="uw@email.com"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="week" className="block text-sm font-medium text-gray-700 mb-1">Gewenste week</label>
                    <input
                      type="text"
                      id="week"
                      className="w-full rounded-lg border-gray-300 border px-4 py-2.5 focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all outline-none"
                      placeholder="Bijv. Week 52"
                    />
                  </div>
                  <div>
                    <label htmlFor="persons" className="block text-sm font-medium text-gray-700 mb-1">Aantal personen</label>
                    <select
                      id="persons"
                      className="w-full rounded-lg border-gray-300 border px-4 py-2.5 focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all outline-none bg-white"
                    >
                      <option value="1">1 Persoon</option>
                      <option value="2">2 Personen</option>
                      <option value="3">3 Personen</option>
                      <option value="4">4 Personen</option>
                      <option value="5">5 Personen</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">Bericht</label>
                  <textarea
                    id="message"
                    rows={4}
                    required
                    className="w-full rounded-lg border-gray-300 border px-4 py-2.5 focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all outline-none resize-y"
                    placeholder="Ik heb een vraag over..."
                  ></textarea>
                </div>

                <button
                  type="submit"
                  disabled={formStatus === 'submitting'}
                  className="w-full bg-primary hover:bg-sky-600 text-white font-bold py-3 px-6 rounded-lg transition-all transform hover:-translate-y-0.5 shadow-lg shadow-sky-500/30 flex items-center justify-center gap-2"
                >
                  {formStatus === 'submitting' ? 'Verzenden...' : 'Verstuur aanvraag'}
                  {!formStatus && <Send size={18} />}
                </button>
              </form>
             )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;