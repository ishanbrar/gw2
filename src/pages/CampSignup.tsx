import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  Calendar, 
  Users, 
  MapPin, 
  Clock, 
  Star, 
  BookOpen, 
  Heart, 
  Shield, 
  Lightbulb, 
  CheckCircle, 
  ArrowRight, 
  Phone, 
  Mail,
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
  Award,
  Target as TargetIcon
} from 'lucide-react'

const CampSignup: React.FC = () => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    age: '',
    grade: '',
    parentName: '',
    parentPhone: '',
    parentEmail: '',
    emergencyContact: '',
    emergencyPhone: '',
    medicalInfo: '',
    dietaryRestrictions: '',
    previousCamp: false,
    interests: [],
    expectations: ''
  })

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target
    if (type === 'checkbox') {
      const checked = (e.target as HTMLInputElement).checked
      setFormData(prev => ({ ...prev, [name]: checked }))
    } else {
      setFormData(prev => ({ ...prev, [name]: value }))
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    setIsSubmitting(false)
    setIsSubmitted(true)
  }

  const campFeatures = [
    {
      icon: <Heart className="w-8 h-8" />,
      title: "Character Building",
      description: "Develop strong moral character through Sikh values, leadership training, and community service projects.",
      color: "from-red-500 to-pink-500",
      benefits: ["Self-confidence", "Moral integrity", "Leadership skills", "Community responsibility"]
    },
    {
      icon: <BookOpen className="w-8 h-8" />,
      title: "Cultural Education",
      description: "Learn about Sikh history, philosophy, language (Gurmukhi), and cultural traditions through interactive sessions.",
      color: "from-blue-500 to-cyan-500",
      benefits: ["Cultural pride", "Historical knowledge", "Language skills", "Traditional wisdom"]
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Community Building",
      description: "Build lasting friendships with peers who share similar values and create a strong support network.",
      color: "from-green-500 to-emerald-500",
      benefits: ["Friendship", "Support network", "Teamwork", "Social skills"]
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: "Life Skills",
      description: "Develop practical life skills including communication, problem-solving, and decision-making abilities.",
      color: "from-purple-500 to-violet-500",
      benefits: ["Communication", "Problem-solving", "Decision-making", "Critical thinking"]
    },
    {
      icon: <Globe className="w-8 h-8" />,
      title: "Interfaith Understanding",
      description: "Learn about different faiths and cultures, promoting tolerance, respect, and global citizenship.",
      color: "from-orange-500 to-red-500",
      benefits: ["Tolerance", "Cultural awareness", "Global perspective", "Interfaith dialogue"]
    },
    {
      icon: <Target className="w-8 h-8" />,
      title: "Goal Setting",
      description: "Learn to set and achieve personal, academic, and spiritual goals with guidance from mentors.",
      color: "from-teal-500 to-blue-500",
      benefits: ["Goal achievement", "Self-discipline", "Motivation", "Success mindset"]
    }
  ]

  const campSchedule = [
    {
      day: "Day 1 - Friday",
      time: "4:00 PM - 9:00 PM",
      activities: [
        "Camp registration and orientation",
        "Welcome dinner and ice-breaker activities",
        "Introduction to camp rules and expectations",
        "Evening prayers and reflection"
      ],
      theme: "Welcome & Orientation"
    },
    {
      day: "Day 2 - Saturday",
      time: "8:00 AM - 9:00 PM",
      activities: [
        "Morning prayers and meditation",
        "Sikh history and philosophy workshops",
        "Cultural activities and crafts",
        "Team building exercises",
        "Evening kirtan and community dinner"
      ],
      theme: "Learning & Culture"
    },
    {
      day: "Day 3 - Sunday",
      time: "8:00 AM - 6:00 PM",
      activities: [
        "Morning prayers and reflection",
        "Leadership and life skills workshops",
        "Community service project",
        "Closing ceremony and certificates",
        "Farewell lunch and goodbyes"
      ],
      theme: "Leadership & Service"
    }
  ]

  const quotes = [
    {
      quote: "ਜਿਨਾ ਗੁਰ ਨਾਲਿ ਵਿਰੋਧੁ ਹੈ ਉਨਾ ਭਾਣਾ ਨਾ ਭਾਵਈ ॥",
      translation: "Those who are in conflict with the Guru do not find acceptance in the Divine Will.",
      source: "Guru Granth Sahib Ji, Ang 1082",
      meaning: "This teaches youth the importance of aligning their will with divine wisdom and the Guru's teachings."
    },
    {
      quote: "ਸੇਵਾ ਕਰਤ ਹੋਇ ਨਿਹਕਾਮੀ ॥ ਤਿਸ ਕਉ ਹੋਤ ਪਰਾਪਤਿ ਸੁਆਮੀ ॥",
      translation: "One who performs selfless service without any desire for reward, attains the Lord Master.",
      source: "Guru Granth Sahib Ji, Ang 286",
      meaning: "Youth learn the value of selfless service and community contribution through camp activities."
    },
    {
      quote: "ਗੁਰਮੁਖਿ ਨਾਦੰ ਗੁਰਮੁਖਿ ਵੇਦੰ ਗੁਰਮੁਖਿ ਰਹਿਆ ਸਮਾਈ ॥",
      translation: "Through the Guru's wisdom, we understand the divine sound; through the Guru's wisdom, we comprehend the Vedas; through the Guru's wisdom, we merge in the Divine.",
      source: "Guru Granth Sahib Ji, Ang 2",
      meaning: "Camp provides opportunities for youth to develop spiritual wisdom and understanding."
    }
  ]

  const campHighlights = [
    {
      title: "Expert Mentors",
      description: "Learn from experienced Sikh scholars, community leaders, and youth mentors who are passionate about sharing knowledge and guiding young minds.",
      icon: <Crown className="w-6 h-6" />
    },
    {
      title: "Safe Environment",
      description: "Our camp provides a secure, nurturing environment where youth can freely express themselves, ask questions, and explore their identity.",
      icon: <Shield className="w-6 h-6" />
    },
    {
      title: "Modern Facilities",
      description: "State-of-the-art facilities including prayer halls, classrooms, recreation areas, and comfortable accommodations for overnight stays.",
      icon: <TargetIcon className="w-6 h-6" />
    },
    {
      title: "Cultural Activities",
      description: "Engage in traditional Sikh arts, music, dance, and crafts while learning about our rich cultural heritage.",
      icon: <Flower className="w-6 h-6" />
    }
  ]

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-gradient-custom flex items-center justify-center px-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto"
        >
          <div className="w-24 h-24 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-12 h-12 text-white" />
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Registration Successful!
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-400 mb-8">
            Thank you for registering for our Youth Leadership Camp! We're excited to have you join us 
            for this transformative experience.
          </p>
          <div className="bg-white dark:bg-gray-800 rounded-xl p-6 mb-8">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">What's Next?</h2>
            <div className="space-y-3 text-left">
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-primary-500 rounded-full mt-2"></div>
                <span className="text-gray-600 dark:text-gray-400">You'll receive a confirmation email within 24 hours</span>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-primary-500 rounded-full mt-2"></div>
                <span className="text-gray-600 dark:text-gray-400">Detailed camp information and packing list will be sent 1 week before camp</span>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-primary-500 rounded-full mt-2"></div>
                <span className="text-gray-600 dark:text-gray-400">Contact us if you have any questions or need to make changes</span>
              </div>
            </div>
          </div>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="/contact" className="btn-primary">
              Contact Us
              <ArrowRight className="w-5 h-5 ml-2" />
            </a>
            <button 
              onClick={() => setIsSubmitted(false)}
              className="btn-outline"
            >
              Register Another Camper
            </button>
          </div>
        </motion.div>
      </div>
    )
  }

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
              Youth <span className="text-gradient">Leadership Camp</span>
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-4xl mx-auto leading-relaxed">
              Join us for an unforgettable three-day experience that combines Sikh values, leadership development, 
              and community building. Our camp is designed to inspire, educate, and empower young Sikhs to become 
              confident leaders and responsible community members.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center items-center">
              <div className="flex items-center space-x-4 text-lg text-gray-600 dark:text-gray-400">
                <Calendar className="w-6 h-6 text-primary-600" />
                <span>December 15-17, 2024</span>
              </div>
              <div className="flex items-center space-x-4 text-lg text-gray-600 dark:text-gray-400">
                <MapPin className="w-6 h-6 text-primary-600" />
                <span>Gurdwara Singh Sabha, Richardson, TX</span>
              </div>
            </div>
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
              Wisdom for Young Leaders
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

      {/* Camp Overview */}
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
              Camp Overview
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
              Our Youth Leadership Camp is designed to provide a comprehensive experience that combines 
              spiritual growth, leadership development, and community building in a fun and engaging environment.
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
                Why Choose Our Camp?
              </h3>
              <div className="space-y-6">
                {campHighlights.map((highlight, index) => (
                  <div key={index} className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-gradient-to-r from-primary-500 to-accent-500 rounded-full flex items-center justify-center text-white flex-shrink-0">
                      {highlight.icon}
                    </div>
                    <div>
                      <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                        {highlight.title}
                      </h4>
                      <p className="text-gray-600 dark:text-gray-400">
                        {highlight.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="bg-gradient-to-br from-primary-500 to-accent-500 rounded-2xl p-8 text-white"
            >
              <h3 className="text-2xl font-bold mb-6">Camp Details</h3>
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <Calendar className="w-6 h-6" />
                  <span><strong>Dates:</strong> December 15-17, 2024</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Clock className="w-6 h-6" />
                  <span><strong>Duration:</strong> 3 days, 2 nights</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Users className="w-6 h-6" />
                  <span><strong>Ages:</strong> 12-18 years old</span>
                </div>
                <div className="flex items-center space-x-3">
                  <MapPin className="w-6 h-6" />
                  <span><strong>Location:</strong> Gurdwara Singh Sabha</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Star className="w-6 h-6" />
                  <span><strong>Capacity:</strong> Limited to 50 campers</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Camp Features */}
      <section className="section-padding bg-gray-50 dark:bg-gray-900">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              What You'll Experience
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
              Our camp offers a unique blend of spiritual, educational, and recreational activities 
              designed to help youth develop into confident, responsible leaders.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {campFeatures.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group"
              >
                <div className="card p-6 h-full group-hover:scale-105 transition-transform duration-300">
                  <div className={`w-16 h-16 bg-gradient-to-r ${feature.color} rounded-full flex items-center justify-center text-white mx-auto mb-4 group-hover:shadow-lg transition-shadow duration-300`}>
                    {feature.icon}
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 mb-4">
                    {feature.description}
                  </p>
                  <div className="space-y-2">
                    <p className="text-sm font-medium text-gray-700 dark:text-gray-300">Key Benefits:</p>
                    <ul className="space-y-1">
                      {feature.benefits.map((benefit, idx) => (
                        <li key={idx} className="flex items-center space-x-2 text-sm text-gray-500 dark:text-gray-400">
                          <div className="w-2 h-2 bg-primary-400 rounded-full"></div>
                          <span>{benefit}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Camp Schedule */}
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
              Camp Schedule
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
              A well-structured program that balances learning, recreation, and spiritual growth. 
              Each day has a specific theme and includes a variety of engaging activities.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {campSchedule.map((day, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group"
              >
                <div className="card p-6 h-full group-hover:scale-105 transition-transform duration-300">
                  <div className="w-16 h-16 bg-gradient-to-r from-gold-500 to-yellow-500 rounded-full flex items-center justify-center text-white mx-auto mb-4 group-hover:shadow-lg transition-shadow duration-300">
                    <Calendar className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                    {day.day}
                  </h3>
                  <div className="text-gold-600 dark:text-gold-400 font-medium mb-3">
                    {day.time}
                  </div>
                  <div className="text-sm text-primary-600 dark:text-primary-400 font-medium mb-4">
                    Theme: {day.theme}
                  </div>
                  <div className="space-y-2">
                    <p className="text-sm font-medium text-gray-700 dark:text-gray-300">Activities:</p>
                    <ul className="space-y-1">
                      {day.activities.map((activity, idx) => (
                        <li key={idx} className="flex items-center space-x-2 text-sm text-gray-500 dark:text-gray-400">
                          <div className="w-2 h-2 bg-gold-400 rounded-full"></div>
                          <span>{activity}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Registration Form */}
      <section className="section-padding bg-gray-50 dark:bg-gray-900">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Register for Camp
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
              Secure your spot at our Youth Leadership Camp. Registration is limited to ensure 
              quality experience and personal attention for each camper.
            </p>
          </motion.div>

          <motion.form onSubmit={handleSubmit} className="card p-8 max-w-4xl mx-auto">
            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  First Name *
                </label>
                <input
                  type="text"
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Last Name *
                </label>
                <input
                  type="text"
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                />
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Email *
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Phone Number
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                />
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Age *
                </label>
                <select
                  name="age"
                  value={formData.age}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                >
                  <option value="">Select Age</option>
                  <option value="12">12 years</option>
                  <option value="13">13 years</option>
                  <option value="14">14 years</option>
                  <option value="15">15 years</option>
                  <option value="16">16 years</option>
                  <option value="17">17 years</option>
                  <option value="18">18 years</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Grade Level
                </label>
                <select
                  name="grade"
                  value={formData.grade}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                >
                  <option value="">Select Grade</option>
                  <option value="7">7th Grade</option>
                  <option value="8">8th Grade</option>
                  <option value="9">9th Grade</option>
                  <option value="10">10th Grade</option>
                  <option value="11">11th Grade</option>
                  <option value="12">12th Grade</option>
                </select>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Parent/Guardian Name *
                </label>
                <input
                  type="text"
                  name="parentName"
                  value={formData.parentName}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Parent/Guardian Phone *
                </label>
                <input
                  type="tel"
                  name="parentPhone"
                  value={formData.parentPhone}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                />
              </div>
            </div>

            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Parent/Guardian Email *
              </label>
              <input
                type="email"
                name="parentEmail"
                value={formData.parentEmail}
                onChange={handleInputChange}
                required
                className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
              />
            </div>

            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Emergency Contact Name *
                </label>
                <input
                  type="text"
                  name="emergencyContact"
                  value={formData.emergencyContact}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Emergency Contact Phone *
                </label>
                <input
                  type="tel"
                  name="emergencyPhone"
                  value={formData.emergencyPhone}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                />
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Medical Information
                </label>
                <textarea
                  name="medicalInfo"
                  value={formData.medicalInfo}
                  onChange={handleInputChange}
                  rows={3}
                  placeholder="Any medical conditions, allergies, or special needs we should know about..."
                  className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Dietary Restrictions
                </label>
                <textarea
                  name="dietaryRestrictions"
                  value={formData.dietaryRestrictions}
                  onChange={handleInputChange}
                  rows={3}
                  placeholder="Any dietary restrictions or food allergies..."
                  className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                />
              </div>
            </div>

            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Camp Expectations
              </label>
              <textarea
                name="expectations"
                value={formData.expectations}
                onChange={handleInputChange}
                rows={4}
                placeholder="What do you hope to learn or achieve at camp? What are your expectations?"
                className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
              />
            </div>

            <div className="mb-8">
              <label className="flex items-center space-x-3">
                <input
                  type="checkbox"
                  name="previousCamp"
                  checked={formData.previousCamp}
                  onChange={handleInputChange}
                  className="w-4 h-4 text-primary-600 border-gray-300 rounded focus:ring-primary-500"
                />
                <span className="text-sm text-gray-700 dark:text-gray-300">
                  I have attended this camp or similar programs before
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
                  Submitting Registration...
                </div>
              ) : (
                <div className="flex items-center justify-center">
                  Submit Registration
                  <ArrowRight className="w-5 h-5 ml-2" />
                </div>
              )}
            </button>
          </motion.form>
        </div>
      </section>

      {/* Contact Information */}
      <section className="section-padding bg-gradient-to-r from-primary-600 to-accent-600">
        <div className="container-custom text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
              Questions About Camp?
            </h2>
            <p className="text-xl text-primary-100 mb-8 max-w-3xl mx-auto">
              We're here to help! If you have any questions about the camp, registration process, 
              or need assistance, please don't hesitate to reach out to our camp coordinators.
            </p>
            <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
              <div className="text-center">
                <Phone className="w-12 h-12 text-white mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-white mb-2">Phone</h3>
                <p className="text-primary-100">(972) 235-3388</p>
              </div>
              <div className="text-center">
                <Mail className="w-12 h-12 text-white mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-white mb-2">Email</h3>
                <p className="text-primary-100">camp@gssofnt.com</p>
              </div>
              <div className="text-center">
                <Clock className="w-12 h-12 text-white mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-white mb-2">Office Hours</h3>
                <p className="text-primary-100">Mon-Fri: 9 AM - 5 PM</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

export default CampSignup
