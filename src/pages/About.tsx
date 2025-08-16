import React from 'react'
import { motion } from 'framer-motion'
import { Users, Clock, MapPin, Phone, Mail, Heart, Star, BookOpen, Shield, Lightbulb, Globe, Award, Target, Eye, Zap, CheckCircle } from 'lucide-react'
import { aboutImages, gurdwaraImages, peopleImages, eventImages, placeholderImages, getImage } from '@/assets/images'

const About: React.FC = () => {
  const services = [
    {
      icon: <BookOpen className="w-8 h-8" />,
      title: "Daily Prayers & Kirtan",
      description: "Morning and evening prayers with devotional music (kirtan) that creates a spiritual atmosphere for meditation and reflection.",
      details: ["Amrit Vela (5:00 AM)", "Evening prayers (6:00 PM)", "Special weekend kirtan", "Gurbani recitation"],
      image: aboutImages.prayer
    },
    {
      icon: <Heart className="w-8 h-8" />,
      title: "Langar (Community Kitchen)",
      description: "Free vegetarian meals served to all visitors, embodying the Sikh principle of equality and selfless service.",
      details: ["Daily langar service", "Weekend community meals", "Special festival feasts", "Volunteer opportunities"],
      image: aboutImages.langar
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Educational Programs",
      description: "Comprehensive learning opportunities for all ages, from children to adults, covering Sikh history, philosophy, and culture.",
      details: ["Sunday school for children", "Gurmukhi language classes", "Sikh history workshops", "Philosophy discussions"],
      image: aboutImages.community
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Cultural Events",
      description: "Celebration of Sikh festivals and cultural traditions, bringing the community together in joy and unity.",
      details: ["Gurpurabs (Guru's birthdays)", "Vaisakhi celebration", "Cultural performances", "Community gatherings"],
      image: eventImages.vaisakhi
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: "Community Service",
      description: "Various seva (selfless service) activities that help those in need and strengthen community bonds.",
      details: ["Food drives", "Blood donation camps", "Senior citizen support", "Youth mentoring"],
      image: aboutImages.volunteers
    },
    {
      icon: <Globe className="w-8 h-8" />,
      title: "Interfaith Outreach",
      description: "Building bridges with other faith communities through dialogue, joint events, and collaborative service projects.",
      details: ["Interfaith meetings", "Joint community service", "Cultural exchange programs", "Understanding workshops"],
      image: aboutImages.community
    }
  ]

  const values = [
    {
      icon: <Heart className="w-6 h-6" />,
      title: "Equality (Sarbat da Bhala)",
      description: "We believe in the fundamental equality of all human beings, regardless of race, gender, religion, or social status.",
      principle: "Core Sikh Value"
    },
    {
      icon: <Shield className="w-6 h-6" />,
      title: "Justice & Truth (Satya & Nyaya)",
      description: "Standing up for truth and justice, defending the rights of the oppressed, and speaking out against injustice.",
      principle: "Moral Foundation"
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: "Selfless Service (Seva)",
      description: "Dedication to serving others without expectation of reward, putting community needs before personal gain.",
      principle: "Service Ethos"
    },
    {
      icon: <BookOpen className="w-6 h-6" />,
      title: "Continuous Learning (Gyan)",
      description: "Commitment to lifelong learning, spiritual growth, and the pursuit of wisdom through study and reflection.",
      principle: "Growth Mindset"
    },
    {
      icon: <Globe className="w-6 h-6" />,
      title: "Unity in Diversity (Ekta)",
      description: "Embracing diversity while fostering unity, recognizing that different paths can lead to the same divine truth.",
      principle: "Inclusive Vision"
    },
    {
      icon: <Target className="w-6 h-6" />,
      title: "Courage & Determination (Chardi Kala)",
      description: "Maintaining high spirits and optimism even in difficult times, facing challenges with courage and faith.",
      principle: "Spiritual Strength"
    }
  ]

  const history = [
    {
      year: "1999",
      title: "Foundation & Vision",
      description: "A small group of Sikh families in Richardson came together with a vision to create a spiritual and cultural center for the growing Sikh community in North Texas."
    },
    {
      year: "2001",
      title: "First Gurdwara Building",
      description: "The community purchased and renovated its first building, establishing a permanent home for prayers, education, and community gatherings."
    },
    {
      year: "2005",
      title: "Educational Programs Begin",
      description: "Launched comprehensive educational programs including Sunday school, Gurmukhi classes, and cultural workshops for children and adults."
    },
    {
      year: "2010",
      title: "Community Expansion",
      description: "The Gurdwara expanded its facilities to accommodate the growing community, adding a larger prayer hall and community center."
    },
    {
      year: "2015",
      title: "Interfaith Initiatives",
      description: "Established strong partnerships with other faith communities, promoting understanding and collaborative service projects."
    },
    {
      year: "2020",
      title: "Digital Transformation",
      description: "Adapted to modern technology, offering online services and virtual programs while maintaining the core spiritual experience."
    },
    {
      year: "2024",
      title: "25th Anniversary",
      description: "Celebrating 25 years of service, community building, and spiritual growth, with expanded programs and renewed commitment to our mission."
    }
  ]

  const quotes = [
    {
      quote: "ਜਿਨਾ ਗੁਰ ਨਾਲਿ ਵਿਰੋਧੁ ਹੈ ਉਨਾ ਭਾਣਾ ਨਾ ਭਾਵਈ ॥",
      translation: "Those who are in conflict with the Guru do not find acceptance in the Divine Will.",
      source: "Guru Granth Sahib Ji, Ang 1082",
      meaning: "This teaches us the importance of aligning our will with divine wisdom and the Guru's teachings."
    },
    {
      quote: "ਗੁਰਮੁਖਿ ਨਾਦੰ ਗੁਰਮੁਖਿ ਵੇਦੰ ਗੁਰਮੁਖਿ ਰਹਿਆ ਸਮਾਈ ॥",
      translation: "Through the Guru's wisdom, we understand the divine sound; through the Guru's wisdom, we comprehend the Vedas; through the Guru's wisdom, we merge in the Divine.",
      source: "Guru Granth Sahib Ji, Ang 2",
      meaning: "The Guru's guidance is essential for spiritual understanding and divine connection."
    },
    {
      quote: "ਸੇਵਾ ਕਰਤ ਹੋਇ ਨਿਹਕਾਮੀ ॥ ਤਿਸ ਕਉ ਹੋਤ ਪਰਾਪਤਿ ਸੁਆਮੀ ॥",
      translation: "One who performs selfless service without any desire for reward, attains the Lord Master.",
      source: "Guru Granth Sahib Ji, Ang 286",
      meaning: "Selfless service is the path to spiritual fulfillment and divine connection."
    }
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-primary-50 via-white to-accent-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src={getImage(aboutImages.gurdwara, placeholderImages.hero)} 
            alt="Gurdwara Singh Sabha of North Texas"
            className="w-full h-full object-cover opacity-20"
          />
        </div>
        <div className="container-custom text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white mb-6">
              About <span className="text-gradient">Our Gurdwara</span>
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-4xl mx-auto leading-relaxed">
              Discover the rich history, core values, and comprehensive services that make our Gurdwara 
              a beacon of spiritual light and community service in North Texas. For over 25 years, 
              we have been serving the spiritual and cultural needs of our diverse community.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="section-padding bg-white dark:bg-gray-800">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-6">
                Our Mission
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-400 mb-6 leading-relaxed">
                To provide a welcoming spiritual sanctuary where individuals and families can connect with Sikh values, 
                learn about our rich cultural heritage, and participate in community service. We strive to foster 
                understanding, promote equality, and build bridges between different faiths and cultures.
              </p>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <CheckCircle className="w-6 h-6 text-green-500 mt-1 flex-shrink-0" />
                  <span className="text-gray-700 dark:text-gray-300">Create an inclusive spiritual environment</span>
                </div>
                <div className="flex items-start space-x-3">
                  <CheckCircle className="w-6 h-6 text-green-500 mt-1 flex-shrink-0" />
                  <span className="text-gray-700 dark:text-gray-300">Preserve and share Sikh cultural heritage</span>
                </div>
                <div className="flex items-start space-x-3">
                  <CheckCircle className="w-6 h-6 text-green-500 mt-1 flex-shrink-0" />
                  <span className="text-gray-700 dark:text-gray-300">Serve the community through selfless service</span>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-6">
                Our Vision
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-400 mb-6 leading-relaxed">
                To be a leading spiritual and cultural center that inspires individuals to live by Sikh values, 
                promotes interfaith harmony, and serves as a model of community engagement and social responsibility. 
                We envision a world where the principles of equality, justice, and selfless service guide human interactions.
              </p>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <Target className="w-6 h-6 text-blue-500 mt-1 flex-shrink-0" />
                  <span className="text-gray-700 dark:text-gray-300">Become a beacon of spiritual wisdom</span>
                </div>
                <div className="flex items-start space-x-3">
                  <Target className="w-6 h-6 text-blue-500 mt-1 flex-shrink-0" />
                  <span className="text-gray-700 dark:text-gray-300">Foster interfaith understanding and cooperation</span>
                </div>
                <div className="flex items-start space-x-3">
                  <Target className="w-6 h-6 text-blue-500 mt-1 flex-shrink-0" />
                  <span className="text-gray-700 dark:text-gray-300">Inspire positive social change through service</span>
                </div>
              </div>
            </motion.div>
          </div>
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
              Wisdom from the Guru Granth Sahib Ji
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

      {/* Services */}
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
              Our Services & Programs
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
              Comprehensive spiritual, educational, and community services that enrich lives and strengthen our community
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="card p-6 text-center hover:shadow-xl transition-shadow duration-300"
              >
                <div className="w-16 h-16 bg-gradient-to-r from-primary-500 to-accent-500 rounded-full flex items-center justify-center text-white mx-auto mb-4">
                  {service.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                  {service.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 mb-4">
                  {service.description}
                </p>
                <div className="w-full h-32 rounded-lg overflow-hidden mb-4">
                  <img 
                    src={getImage(service.image, placeholderImages.square)} 
                    alt={service.title}
                    className="w-full h-full object-cover"
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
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
              Our Core Values
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
              The fundamental principles that guide our community and shape our interactions with each other and the world
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group"
              >
                <div className="card p-6 h-full group-hover:scale-105 transition-transform duration-300">
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 bg-gradient-to-r from-primary-500 to-accent-500 rounded-full flex items-center justify-center text-white">
                      {value.icon}
                    </div>
                    <span className="px-3 py-1 rounded-full text-xs font-medium bg-primary-100 text-primary-800 dark:bg-primary-900/20 dark:text-primary-400">
                      {value.principle}
                    </span>
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                    {value.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400">
                    {value.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* History Timeline */}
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
              Our Journey Through Time
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
              From humble beginnings to a thriving spiritual and cultural center - the story of our Gurdwara's growth
            </p>
          </motion.div>

          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 w-1 bg-gradient-to-b from-primary-500 to-accent-500 h-full"></div>
            
            <div className="space-y-12">
              {history.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: index * 0.2 }}
                  viewport={{ once: true }}
                  className={`relative flex items-center ${
                    index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'
                  }`}
                >
                  {/* Timeline dot */}
                  <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-primary-500 rounded-full border-4 border-white dark:border-gray-800"></div>
                  
                  {/* Content */}
                  <div className={`w-5/12 ${index % 2 === 0 ? 'pr-8 text-right' : 'pl-8 text-left'}`}>
                    <div className="card p-6">
                      <div className="text-2xl font-bold text-primary-600 dark:text-primary-400 mb-2">
                        {item.year}
                      </div>
                      <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                        {item.title}
                      </h3>
                      <p className="text-gray-600 dark:text-gray-400">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contact Information */}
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
              Visit Us
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
              We're located in the heart of Richardson, Texas, and welcome visitors from all backgrounds
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              viewport={{ once: true }}
              className="text-center p-6 rounded-xl bg-gradient-to-br from-primary-50 to-primary-100 dark:from-primary-900/20 dark:to-primary-800/20"
            >
              <MapPin className="w-12 h-12 text-primary-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">Address</h3>
              <p className="text-gray-600 dark:text-gray-400">
                1201 Abrams Rd<br />
                Richardson, TX 75081
              </p>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
              className="text-center p-6 rounded-xl bg-gradient-to-br from-accent-50 to-accent-100 dark:from-accent-900/20 dark:to-accent-800/20"
            >
              <Phone className="w-12 h-12 text-accent-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">Phone</h3>
              <p className="text-gray-600 dark:text-gray-400">(972) 235-3388</p>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              viewport={{ once: true }}
              className="text-center p-6 rounded-xl bg-gradient-to-br from-yellow-50 to-yellow-100 dark:from-yellow-900/20 dark:to-yellow-800/20"
            >
              <Clock className="w-12 h-12 text-yellow-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">Hours</h3>
              <p className="text-gray-600 dark:text-gray-400">
                Open daily<br />
                Morning to evening
              </p>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default About
