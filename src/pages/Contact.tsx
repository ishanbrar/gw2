import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  Heart, 
  Users, 
  MessageCircle, 
  Send, 
  CheckCircle, 
  Star, 
  CreditCard, 
  Gift,
  Globe,
  Target,
  Eye,
  Zap,
  Crown,
  Sword,
  Flower,
  Compass,
  Sun,
  Moon,
  Shield,
  Lightbulb,
  BookOpen
} from 'lucide-react'

const Contact: React.FC = () => {
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  })

  const [donationForm, setDonationForm] = useState({
    name: '',
    email: '',
    amount: '',
    purpose: '',
    anonymous: false
  })

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleContactChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target
    if (type === 'checkbox') {
      const checked = (e.target as HTMLInputElement).checked
      setContactForm(prev => ({ ...prev, [name]: checked }))
    } else {
      setContactForm(prev => ({ ...prev, [name]: value }))
    }
  }

  const handleDonationChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target
    if (type === 'checkbox') {
      const checked = (e.target as HTMLInputElement).checked
      setDonationForm(prev => ({ ...prev, [name]: checked }))
    } else {
      setDonationForm(prev => ({ ...prev, [name]: value }))
    }
  }

  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    setIsSubmitting(false)
    setIsSubmitted(true)
    
    // Reset form after 5 seconds
    setTimeout(() => setIsSubmitted(false), 5000)
  }

  const handleDonationSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    setIsSubmitting(false)
    setIsSubmitted(true)
    
    // Reset form after 5 seconds
    setTimeout(() => setIsSubmitted(false), 5000)
  }

  const donationPurposes = [
    {
      title: "General Fund",
      description: "Support general operations, maintenance, and daily activities of the Gurdwara",
      icon: <Heart className="w-6 h-6" />,
      impact: "Helps maintain facilities and support daily operations"
    },
    {
      title: "Langar Service",
      description: "Contribute to our community kitchen that serves free meals to all visitors",
      icon: <Users className="w-6 h-6" />,
      impact: "Provides nutritious meals to hundreds of people daily"
    },
    {
      title: "Educational Programs",
      description: "Support Sunday school, language classes, and cultural education initiatives",
      icon: <BookOpen className="w-6 h-6" />,
      impact: "Enables youth education and cultural preservation"
    },
    {
      title: "Community Outreach",
      description: "Fund interfaith programs, community service, and charitable activities",
      icon: <Globe className="w-6 h-6" />,
      impact: "Promotes understanding and serves the broader community"
    },
    {
      title: "Facility Improvements",
      description: "Help maintain and improve our Gurdwara buildings and grounds",
      icon: <Shield className="w-6 h-6" />,
      impact: "Ensures a safe and welcoming environment for all"
    },
    {
      title: "Youth Programs",
      description: "Support summer camps, leadership training, and youth activities",
      icon: <Target className="w-6 h-6" />,
      impact: "Invests in the next generation of community leaders"
    }
  ]

  const quickActions = [
    {
      title: "Schedule a Visit",
      description: "Plan your visit to our Gurdwara and experience Sikh hospitality",
      icon: <MapPin className="w-8 h-8" />,
      action: "Plan Visit",
      color: "from-blue-500 to-cyan-500"
    },
    {
      title: "Join Our Community",
      description: "Become part of our growing Sikh community in North Texas",
      icon: <Users className="w-8 h-8" />,
      action: "Learn More",
      color: "from-green-500 to-emerald-500"
    },
    {
      title: "Volunteer",
      description: "Contribute your time and skills to serve our community",
      icon: <Heart className="w-8 h-8" />,
      action: "Get Involved",
      color: "from-red-500 to-pink-500"
    },
    {
      title: "Make a Donation",
      description: "Support our mission through financial contributions",
      icon: <Gift className="w-8 h-8" />,
      action: "Donate Now",
      color: "from-purple-500 to-violet-500"
    }
  ]

  const quotes = [
    {
      quote: "ਜਿਨਾ ਗੁਰ ਨਾਲਿ ਵਿਰੋਧੁ ਹੈ ਉਨਾ ਭਾਣਾ ਨਾ ਭਾਵਈ ॥",
      translation: "Those who are in conflict with the Guru do not find acceptance in the Divine Will.",
      source: "Guru Granth Sahib Ji, Ang 1082",
      meaning: "This teaches us the importance of approaching spiritual places with an open and respectful heart."
    },
    {
      quote: "ਸੇਵਾ ਕਰਤ ਹੋਇ ਨਿਹਕਾਮੀ ॥ ਤਿਸ ਕਉ ਹੋਤ ਪਰਾਪਤਿ ਸੁਆਮੀ ॥",
      translation: "One who performs selfless service without any desire for reward, attains the Lord Master.",
      source: "Guru Granth Sahib Ji, Ang 286",
      meaning: "Selfless service and giving bring spiritual fulfillment and divine connection."
    },
    {
      quote: "ਗੁਰਮੁਖਿ ਨਾਦੰ ਗੁਰਮੁਖਿ ਵੇਦੰ ਗੁਰਮੁਖਿ ਰਹਿਆ ਸਮਾਈ ॥",
      translation: "Through the Guru's wisdom, we understand the divine sound; through the Guru's wisdom, we comprehend the Vedas; through the Guru's wisdom, we merge in the Divine.",
      source: "Guru Granth Sahib Ji, Ang 2",
      meaning: "Seeking guidance and wisdom leads to spiritual understanding and growth."
    }
  ]

  const contactMethods = [
    {
      title: "Visit Us",
      description: "Experience the warmth of Sikh hospitality in person",
      details: "1201 Abrams Rd, Richardson, TX 75081",
      icon: <MapPin className="w-6 h-6" />,
      color: "from-blue-500 to-cyan-500"
    },
    {
      title: "Call Us",
      description: "Speak directly with our community members",
      details: "(972) 235-3388",
      icon: <Phone className="w-6 h-6" />,
      color: "from-green-500 to-emerald-500"
    },
    {
      title: "Email Us",
      description: "Send us a message and we'll respond promptly",
      details: "info@gssofnt.com",
      icon: <Mail className="w-6 h-6" />,
      color: "from-purple-500 to-violet-500"
    },
    {
      title: "Office Hours",
      description: "Visit during our regular business hours",
      details: "Monday - Friday: 9:00 AM - 5:00 PM",
      icon: <Clock className="w-6 h-6" />,
      color: "from-orange-500 to-red-500"
    }
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-primary-50 via-white to-accent-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
        <div className="container-custom text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white mb-6">
              Get in <span className="text-gradient">Touch</span>
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-4xl mx-auto leading-relaxed">
              We'd love to hear from you! Whether you have questions about visiting our Gurdwara, 
              want to learn more about Sikhism, or are interested in supporting our community, 
              we're here to help. Reach out to us through any of the methods below.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Spiritual Quotes Section */}
      <section className="section-padding bg-gradient-to-r from-primary-600 to-accent-600">
        <div className="container-custom text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-12">
              Wisdom for Connection
            </h2>
            <div className="grid md:grid-cols-3 gap-8">
              {quotes.map((quote, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: index * 0.2 }}
                  viewport={{ once: true }}
                  className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20"
                >
                  <blockquote className="text-lg text-white mb-4 font-gurmukhi leading-relaxed">
                    "{quote.quote}"
                  </blockquote>
                  <p className="text-primary-100 mb-3 font-medium">
                    {quote.translation}
                  </p>
                  <p className="text-sm text-primary-200 mb-2">
                    — {quote.source}
                  </p>
                  <p className="text-sm text-primary-100 italic">
                    {quote.meaning}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Quick Actions */}
      <section className="section-padding bg-white dark:bg-gray-800">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Quick Actions
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
              Take the next step in your journey with our community. Choose from these 
              options to get started or learn more about what we offer.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {quickActions.map((action, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group"
              >
                <div className="card p-6 text-center h-full group-hover:scale-105 transition-transform duration-300">
                  <div className={`w-16 h-16 bg-gradient-to-r ${action.color} rounded-full flex items-center justify-center text-white mx-auto mb-4 group-hover:shadow-lg transition-shadow duration-300`}>
                    {action.icon}
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                    {action.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 mb-4">
                    {action.description}
                  </p>
                  <button className="btn-outline w-full group-hover:bg-primary-600 group-hover:text-white transition-colors duration-300">
                    {action.action}
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Information & Form */}
      <section className="section-padding bg-gray-50 dark:bg-gray-900">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-8">
                Contact Information
              </h2>
              <div className="space-y-6">
                {contactMethods.map((method, index) => (
                  <div key={index} className="flex items-start space-x-4">
                    <div className={`w-12 h-12 bg-gradient-to-r ${method.color} rounded-full flex items-center justify-center text-white flex-shrink-0`}>
                      {method.icon}
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                        {method.title}
                      </h3>
                      <p className="text-gray-600 dark:text-gray-400 mb-2">
                        {method.description}
                      </p>
                      <p className="text-primary-600 dark:text-primary-400 font-medium">
                        {method.details}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-8 p-6 bg-gradient-to-r from-primary-500 to-accent-500 rounded-xl text-white">
                <h3 className="text-xl font-semibold mb-4">Emergency Contact</h3>
                <p className="mb-2">For urgent matters outside of office hours:</p>
                <p className="font-medium">(972) 235-3388</p>
                <p className="text-sm opacity-90 mt-2">
                  Leave a message and we'll respond as soon as possible.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-8">
                Send Us a Message
              </h2>
              <form onSubmit={handleContactSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={contactForm.name}
                      onChange={handleContactChange}
                      required
                      className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Email *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={contactForm.email}
                      onChange={handleContactChange}
                      required
                      className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={contactForm.phone}
                    onChange={handleContactChange}
                    className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Subject *
                  </label>
                  <input
                    type="text"
                    name="subject"
                    value={contactForm.subject}
                    onChange={handleContactChange}
                    required
                    className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Message *
                  </label>
                  <textarea
                    name="message"
                    value={contactForm.message}
                    onChange={handleContactChange}
                    rows={5}
                    required
                    placeholder="Tell us how we can help you..."
                    className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <div className="flex items-center justify-center">
                      <div className="spinner w-5 h-5 mr-2"></div>
                      Sending Message...
                    </div>
                  ) : (
                    <div className="flex items-center justify-center">
                      Send Message
                      <Send className="w-5 h-5 ml-2" />
                    </div>
                  )}
                </button>

                {isSubmitted && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg p-4 text-green-800 dark:text-green-200"
                  >
                    <div className="flex items-center space-x-2">
                      <CheckCircle className="w-5 h-5 text-green-600" />
                      <span className="font-medium">Message sent successfully!</span>
                    </div>
                    <p className="text-sm mt-1">
                      Thank you for contacting us. We'll respond to your message within 24 hours.
                    </p>
                  </motion.div>
                )}
              </form>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Donation Section */}
      <section className="section-padding bg-white dark:bg-gray-800">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-6">
                How Your Donations Help
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-400 mb-8 leading-relaxed">
                Your generous contributions enable us to maintain our facilities, provide free langar 
                (community meals), support educational programs, and serve the broader community. 
                Every donation, no matter the size, makes a meaningful difference.
              </p>
              
              <div className="space-y-6">
                {donationPurposes.map((purpose, index) => (
                  <div key={index} className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-gradient-to-r from-primary-500 to-accent-500 rounded-full flex items-center justify-center text-white flex-shrink-0">
                      {purpose.icon}
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                        {purpose.title}
                      </h3>
                      <p className="text-gray-600 dark:text-gray-400 mb-2">
                        {purpose.description}
                      </p>
                      <p className="text-sm text-primary-600 dark:text-primary-400">
                        <strong>Impact:</strong> {purpose.impact}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-8 p-6 bg-gradient-to-r from-gold-500 to-yellow-500 rounded-xl text-white">
                <h3 className="text-xl font-semibold mb-4">Transparency Promise</h3>
                <p className="mb-2">We are committed to transparency in how we use your donations:</p>
                <ul className="space-y-1 text-sm">
                  <li>• Regular financial reports available to donors</li>
                  <li>• 100% of donations go directly to programs and services</li>
                  <li>• No administrative fees deducted from your gift</li>
                </ul>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-8">
                Make a Donation
              </h2>
              <form onSubmit={handleDonationSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={donationForm.name}
                      onChange={handleDonationChange}
                      required
                      className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Email *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={donationForm.email}
                      onChange={handleDonationChange}
                      required
                      className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Amount *
                    </label>
                    <select
                      name="amount"
                      value={donationForm.amount}
                      onChange={handleDonationChange}
                      required
                      className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                    >
                      <option value="">Select Amount</option>
                      <option value="25">$25</option>
                      <option value="50">$50</option>
                      <option value="100">$100</option>
                      <option value="250">$250</option>
                      <option value="500">$500</option>
                      <option value="1000">$1,000</option>
                      <option value="custom">Custom Amount</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Purpose
                    </label>
                    <select
                      name="purpose"
                      value={donationForm.purpose}
                      onChange={handleDonationChange}
                      className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                    >
                      <option value="">Select Purpose</option>
                      <option value="general">General Fund</option>
                      <option value="langar">Langar Service</option>
                      <option value="education">Educational Programs</option>
                      <option value="outreach">Community Outreach</option>
                      <option value="facilities">Facility Improvements</option>
                      <option value="youth">Youth Programs</option>
                    </select>
                  </div>
                </div>

                <div className="mb-6">
                  <label className="flex items-center space-x-3">
                    <input
                      type="checkbox"
                      name="anonymous"
                      checked={donationForm.anonymous}
                      onChange={handleDonationChange}
                      className="w-4 h-4 text-primary-600 border-gray-300 rounded focus:ring-primary-500"
                    />
                    <span className="text-sm text-gray-700 dark:text-gray-300">
                      Make this donation anonymous
                    </span>
                  </label>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <div className="flex items-center justify-center">
                      <div className="spinner w-5 h-5 mr-2"></div>
                      Processing Donation...
                    </div>
                  ) : (
                    <div className="flex items-center justify-center">
                      <Gift className="w-5 h-5 mr-2" />
                      Make Donation
                    </div>
                  )}
                </button>

                {isSubmitted && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg p-4 text-green-800 dark:text-green-200"
                  >
                    <div className="flex items-center space-x-2">
                      <CheckCircle className="w-5 h-5 text-green-600" />
                      <span className="font-medium">Donation submitted successfully!</span>
                    </div>
                    <p className="text-sm mt-1">
                      Thank you for your generous support. We'll send you a confirmation email shortly.
                    </p>
                  </motion.div>
                )}
              </form>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="section-padding bg-gray-50 dark:bg-gray-900">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Find Us
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
              Visit our Gurdwara in the heart of Richardson, Texas. We're conveniently located 
              near major highways and public transportation for easy access.
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg">
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                  Location Details
                </h3>
                <div className="space-y-4">
                  <div className="flex items-start space-x-3">
                    <MapPin className="w-5 h-5 text-primary-600 mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="font-medium text-gray-900 dark:text-white">Address</p>
                      <p className="text-gray-600 dark:text-gray-400">
                        1201 Abrams Rd<br />
                        Richardson, TX 75081
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <Clock className="w-5 h-5 text-primary-600 mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="font-medium text-gray-900 dark:text-white">Visiting Hours</p>
                      <p className="text-gray-600 dark:text-gray-400">
                        Daily: 5:00 AM - 9:00 PM<br />
                        Office Hours: Mon-Fri 9:00 AM - 5:00 PM
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <Phone className="w-5 h-5 text-primary-600 mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="font-medium text-gray-900 dark:text-white">Phone</p>
                      <p className="text-gray-600 dark:text-gray-400">(972) 235-3388</p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <div className="w-80 h-80 bg-gradient-to-br from-primary-400 to-accent-400 rounded-xl mx-auto flex items-center justify-center">
                <div className="text-center text-white">
                  <MapPin className="w-24 h-24 mx-auto mb-4" />
                  <h3 className="text-2xl font-bold mb-2">Interactive Map</h3>
                  <p className="text-lg opacity-90">
                    Google Maps integration<br />
                    coming soon
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Contact
