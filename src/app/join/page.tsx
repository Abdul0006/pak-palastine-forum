'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';

const JoinUsPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [submitError, setSubmitError] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitError('');
    
    // Simulate form submission
    try {
      // In a real application, you would send the form data to your backend here
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Reset form and show success message
      setFormData({ name: '', email: '', message: '' });
      setSubmitSuccess(true);
      
      // Hide success message after 5 seconds
      setTimeout(() => setSubmitSuccess(false), 5000);
    } catch (error) {
      setSubmitError('There was an error submitting your form. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen py-12 bg-palestine-white">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl font-bold text-palestine-black mb-4">Join Our Movement</h1>
          <div className="w-20 h-1 bg-palestine-red mx-auto"></div>
          <p className="mt-4 text-lg text-palestine-black/80 max-w-2xl mx-auto">
            Become part of the movement. Contact us to learn more about how you can contribute to the Palestinian cause.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="bg-gradient-to-r from-palestine-white to-palestine-red/5 rounded-2xl p-8 mb-16 shadow-lg border border-palestine-red/20"
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <div className="bg-palestine-red w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-palestine-black mb-3">Volunteer</h3>
              <p className="text-palestine-black/80">
                Join our volunteer network to help organize events, protests, and awareness campaigns. 
                Your time and skills can make a significant impact in supporting our mission.
              </p>
            </div>
            
            <div className="text-center p-6">
              <div className="bg-palestine-red w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-palestine-black mb-3">Donate</h3>
              <p className="text-palestine-black/80">
                Contribute financially to support humanitarian aid and our organizational activities. 
                Every donation, regardless of size, helps us provide support to those in need.
              </p>
            </div>
            
            <div className="text-center p-6">
              <div className="bg-palestine-red w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-palestine-black mb-3">Spread Awareness</h3>
              <p className="text-palestine-black/80">
                Help us spread the message through social media, word-of-mouth, and community events. 
                Awareness is the first step toward creating meaningful change.
              </p>
            </div>
          </div>
        </motion.div>

        <div className="max-w-4xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="bg-white p-8 rounded-xl shadow-lg border border-palestine-red/20"
          >
            <h2 className="text-2xl font-bold text-palestine-black mb-6">Ways to Contribute</h2>
            
            <div className="space-y-6">
              <div className="flex items-start">
                <div className="bg-palestine-red p-2 rounded-full mr-4 mt-1">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-palestine-black mb-1">Organize Events</h3>
                  <p className="text-palestine-black/80">Plan and host awareness events in your community to educate others about the Palestinian cause.</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <div className="bg-palestine-red p-2 rounded-full mr-4 mt-1">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-palestine-black mb-1">Fundraising</h3>
                  <p className="text-palestine-black/80">Organize fundraising activities to support humanitarian aid for Palestinian communities.</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <div className="bg-palestine-red p-2 rounded-full mr-4 mt-1">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-palestine-black mb-1">Educational Outreach</h3>
                  <p className="text-palestine-black/80">Conduct educational sessions at schools, universities, and community centers about the Palestinian issue.</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <div className="bg-palestine-red p-2 rounded-full mr-4 mt-1">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-palestine-black mb-1">Protest Participation</h3>
                  <p className="text-palestine-black/80">Join peaceful protests and demonstrations to show solidarity and demand accountability.</p>
                </div>
              </div>
            </div>
            
            <div className="mt-8 pt-6 border-t border-palestine-red/20">
              <h3 className="text-lg font-bold text-palestine-black mb-3">Contact Information</h3>
              <div className="space-y-2">
                <p className="text-palestine-black/80"><span className="font-medium">Email:</span> info@pakpalestineforum.org</p>
                <p className="text-palestine-black/80"><span className="font-medium">Phone:</span> +92 300 1234567</p>
                <p className="text-palestine-black/80"><span className="font-medium">Address:</span> Karachi, Pakistan</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="bg-palestine-white p-8 rounded-xl shadow-lg border border-palestine-red/20"
          >
            <h2 className="text-2xl font-bold text-palestine-black mb-6">Get in Touch</h2>
            
            {submitSuccess && (
              <div className="mb-6 p-4 bg-palestine-green/10 text-palestine-green rounded-lg border border-palestine-green">
                Thank you for contacting us! We'll get back to you soon.
              </div>
            )}
            
            {submitError && (
              <div className="mb-6 p-4 bg-palestine-red/10 text-palestine-red rounded-lg border border-palestine-red">
                {submitError}
              </div>
            )}
            
            <form onSubmit={handleSubmit}>
              <div className="mb-6">
                <label htmlFor="name" className="block text-palestine-black font-medium mb-2">Full Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-palestine-black/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-palestine-red focus:border-transparent"
                  placeholder="Enter your full name"
                />
              </div>
              
              <div className="mb-6">
                <label htmlFor="email" className="block text-palestine-black font-medium mb-2">Email Address</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-palestine-black/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-palestine-red focus:border-transparent"
                  placeholder="Enter your email address"
                />
              </div>
              
              <div className="mb-6">
                <label htmlFor="message" className="block text-palestine-black font-medium mb-2">Message</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  className="w-full px-4 py-3 border border-palestine-black/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-palestine-red focus:border-transparent"
                  placeholder="Tell us how you'd like to get involved or ask any questions..."
                ></textarea>
              </div>
              
              <button
                type="submit"
                disabled={isSubmitting}
                className={`w-full py-3 px-6 bg-palestine-red text-palestine-white font-bold rounded-lg hover:bg-palestine-green transition-colors duration-300 ${isSubmitting ? 'opacity-70 cursor-not-allowed' : ''}`}
              >
                {isSubmitting ? 'Sending Message...' : 'Send Message'}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default JoinUsPage;