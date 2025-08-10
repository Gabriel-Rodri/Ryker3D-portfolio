import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, MessageCircle, Calendar, Star, Zap } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
    projectType: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    alert('🚀 Message sent successfully! I\'ll get back to you within 24 hours.');
    setFormData({ name: '', email: '', subject: '', message: '', projectType: '' });
    setIsSubmitting(false);
  };

  const projectTypes = [
    'Character Design',
    'Environment Art',
    'Product Visualization',
    'Architectural Rendering',
    'Game Assets',
    'Animation',
    'Other'
  ];

  const contactMethods = [
    {
      icon: <Mail className="w-6 h-6" />,
      title: "Email",
      value: "ryker@example.com",
      description: "Best for detailed project discussions",
      color: "from-cyan-400 to-blue-500"
    },
    {
      icon: <Phone className="w-6 h-6" />,
      title: "Phone",
      value: "+1 (555) 123-4567",
      description: "Quick consultations and urgent matters",
      color: "from-purple-400 to-pink-500"
    },
    {
      icon: <Calendar className="w-6 h-6" />,
      title: "Schedule",
      value: "Book a Call",
      description: "30-min free consultation available",
      color: "from-green-400 to-emerald-500"
    }
  ];

  return (
    <section id="contact" className="py-20 bg-gradient-to-br from-gray-900 via-purple-900/10 to-gray-900 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-72 h-72 bg-gradient-to-r from-cyan-500/5 to-purple-500/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-gradient-to-r from-pink-500/5 to-yellow-500/5 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-gradient-to-r from-indigo-500/5 to-cyan-500/5 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-20">
          <div className="flex items-center justify-center mb-6">
            <div className="w-12 h-0.5 bg-gradient-to-r from-transparent to-cyan-400 mr-4"></div>
            <MessageCircle className="w-8 h-8 text-cyan-400 animate-pulse" />
            <div className="w-12 h-0.5 bg-gradient-to-l from-transparent to-cyan-400 ml-4"></div>
          </div>
          
          <h2 className="text-5xl md:text-6xl font-black mb-6">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400">
              Let's Create
            </span>
          </h2>
          
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed mb-8">
            Ready to transform your vision into stunning 3D reality? Let's discuss your next project
          </p>

          {/* Quick Stats */}
          <div className="flex justify-center gap-8 mb-8">
            <div className="text-center">
              <div className="text-2xl font-bold text-cyan-400">24h</div>
              <div className="text-sm text-gray-400">Response Time</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-purple-400">500+</div>
              <div className="text-sm text-gray-400">Happy Clients</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-pink-400">5★</div>
              <div className="text-sm text-gray-400">Average Rating</div>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-5 gap-12">
          {/* Contact Methods - Left Side */}
          <div className="lg:col-span-2 space-y-8">
            <div>
              <h3 className="text-3xl font-bold mb-8 text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400">
                Get In Touch
              </h3>
              <p className="text-gray-300 mb-8 text-lg leading-relaxed">
                I'm passionate about bringing creative visions to life through cutting-edge 3D artistry. 
                Whether you need character design, environment art, or product visualization, 
                I'm here to exceed your expectations.
              </p>
            </div>

            {/* Contact Methods */}
            <div className="space-y-6">
              {contactMethods.map((method, index) => (
                <div key={index} className="group relative">
                  <div className="bg-gray-800/50 backdrop-blur-sm p-6 rounded-2xl border border-gray-700/50 hover:border-gray-600/50 transition-all duration-300 transform hover:scale-105">
                    <div className="flex items-start">
                      <div className={`w-14 h-14 bg-gradient-to-r ${method.color} rounded-2xl flex items-center justify-center mr-4 group-hover:scale-110 transition-transform duration-300`}>
                        <div className="text-white">{method.icon}</div>
                      </div>
                      <div className="flex-1">
                        <h4 className="font-bold text-lg mb-1 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-cyan-400 group-hover:to-purple-400 transition-all duration-300">
                          {method.title}
                        </h4>
                        <p className="text-cyan-400 font-semibold mb-1">{method.value}</p>
                        <p className="text-gray-400 text-sm group-hover:text-gray-300 transition-colors">
                          {method.description}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Social Proof */}
            <div className="bg-gradient-to-r from-gray-800/50 to-gray-700/50 backdrop-blur-sm p-6 rounded-2xl border border-gray-700/50">
              <div className="flex items-center mb-4">
                <Star className="w-5 h-5 text-yellow-400 mr-2" />
                <span className="font-bold text-white">Client Testimonial</span>
              </div>
              <p className="text-gray-300 italic mb-3">
                "Ryker's 3D work exceeded all expectations. The attention to detail and creative vision 
                brought our product to life in ways we never imagined."
              </p>
              <p className="text-sm text-gray-400">— Sarah Johnson, Creative Director</p>
            </div>
          </div>

          {/* Contact Form - Right Side */}
          <div className="lg:col-span-3">
            <div className="bg-gray-800/30 backdrop-blur-sm rounded-3xl p-8 border border-gray-700/50">
              <div className="flex items-center mb-8">
                <Zap className="w-6 h-6 text-cyan-400 mr-3" />
                <h3 className="text-2xl font-bold text-white">Start Your Project</h3>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Name and Email Row */}
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="group">
                    <label htmlFor="name" className="block text-sm font-semibold mb-2 text-gray-300 group-focus-within:text-cyan-400 transition-colors">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-4 bg-gray-700/50 border border-gray-600/50 rounded-xl focus:outline-none focus:border-cyan-400 focus:bg-gray-700 transition-all duration-300 text-white placeholder-gray-400"
                      placeholder="Your full name"
                    />
                  </div>
                  <div className="group">
                    <label htmlFor="email" className="block text-sm font-semibold mb-2 text-gray-300 group-focus-within:text-cyan-400 transition-colors">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-4 bg-gray-700/50 border border-gray-600/50 rounded-xl focus:outline-none focus:border-cyan-400 focus:bg-gray-700 transition-all duration-300 text-white placeholder-gray-400"
                      placeholder="your@email.com"
                    />
                  </div>
                </div>

                {/* Project Type and Subject Row */}
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="group">
                    <label htmlFor="projectType" className="block text-sm font-semibold mb-2 text-gray-300 group-focus-within:text-cyan-400 transition-colors">
                      Project Type
                    </label>
                    <select
                      id="projectType"
                      name="projectType"
                      value={formData.projectType}
                      onChange={handleInputChange}
                      className="w-full px-4 py-4 bg-gray-700/50 border border-gray-600/50 rounded-xl focus:outline-none focus:border-cyan-400 focus:bg-gray-700 transition-all duration-300 text-white"
                    >
                      <option value="">Select project type</option>
                      {projectTypes.map((type) => (
                        <option key={type} value={type}>{type}</option>
                      ))}
                    </select>
                  </div>
                  <div className="group">
                    <label htmlFor="subject" className="block text-sm font-semibold mb-2 text-gray-300 group-focus-within:text-cyan-400 transition-colors">
                      Subject *
                    </label>
                    <input
                      type="text"
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-4 bg-gray-700/50 border border-gray-600/50 rounded-xl focus:outline-none focus:border-cyan-400 focus:bg-gray-700 transition-all duration-300 text-white placeholder-gray-400"
                      placeholder="Project subject"
                    />
                  </div>
                </div>

                {/* Message */}
                <div className="group">
                  <label htmlFor="message" className="block text-sm font-semibold mb-2 text-gray-300 group-focus-within:text-cyan-400 transition-colors">
                    Project Details *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    required
                    rows={6}
                    className="w-full px-4 py-4 bg-gray-700/50 border border-gray-600/50 rounded-xl focus:outline-none focus:border-cyan-400 focus:bg-gray-700 transition-all duration-300 resize-none text-white placeholder-gray-400"
                    placeholder="Tell me about your vision, timeline, budget, and any specific requirements..."
                  ></textarea>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-gradient-to-r from-cyan-500 via-purple-500 to-pink-500 hover:from-cyan-400 hover:via-purple-400 hover:to-pink-400 px-8 py-4 rounded-xl font-bold text-lg flex items-center justify-center gap-3 transform hover:scale-105 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      Sending Message...
                    </>
                  ) : (
                    <>
                      <Send size={20} />
                      Send Message
                      <Zap size={20} />
                    </>
                  )}
                </button>
              </form>

              {/* Additional Info */}
              <div className="mt-8 p-4 bg-gradient-to-r from-cyan-500/10 to-purple-500/10 rounded-xl border border-cyan-400/20">
                <p className="text-sm text-gray-300 text-center">
                  🚀 Free consultation included • 💎 Premium quality guaranteed • ⚡ Fast turnaround
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;