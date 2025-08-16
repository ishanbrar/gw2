import React from 'react'
import { motion } from 'framer-motion'
import { 
  MapPin, 
  Clock, 
  Users, 
  Heart, 
  BookOpen, 
  Calendar,
  Phone,
  Mail,
  Info,
  AlertCircle,
  CheckCircle,
  Star,
  ArrowRight,
  Car,
  Bus,
  Train,
  Shield,
  Globe,
  Target,
  Eye,
  Zap,
  Crown,
  Sword,
  Flower,
  Compass,
  Sun,
  Moon
} from 'lucide-react'

const VisitorsGuide: React.FC = () => {
  const etiquette = [
    {
      icon: <CheckCircle className="w-6 h-6" />,
      title: "Cover your head",
      description: "Please cover your head with a scarf, hat, or turban before entering the prayer hall. This shows respect for the sacred space and Sikh tradition.",
      category: "Required",
      details: "Head coverings are available at the entrance if you don't have one"
    },
    {
      icon: <CheckCircle className="w-6 h-6" />,
      title: "Remove shoes",
      description: "Remove your shoes before entering the prayer hall. Shoe racks are provided for your convenience. This practice symbolizes leaving worldly concerns outside.",
      category: "Required",
      details: "Clean socks or stockings are recommended"
    },
    {
      icon: <CheckCircle className="w-6 h-6" />,
      title: "Dress modestly",
      description: "Wear modest, respectful clothing that covers shoulders and knees. This shows respect for the spiritual environment and the community.",
      category: "Required",
      details: "Avoid revealing or tight-fitting clothing"
    },
    {
      icon: <CheckCircle className="w-6 h-6" />,
      title: "Bow respectfully",
      description: "Bow respectfully to the Guru Granth Sahib Ji when entering and leaving the prayer hall. This gesture shows reverence for the sacred scripture.",
      category: "Respectful",
      details: "A slight bow with hands folded is appropriate"
    },
    {
      icon: <CheckCircle className="w-6 h-6" />,
      title: "Maintain silence",
      description: "Keep quiet during prayers and maintain a respectful atmosphere. This allows others to focus on their spiritual practice and meditation.",
      category: "Respectful",
      details: "Turn off or silence mobile phones"
    },
    {
      icon: <CheckCircle className="w-6 h-6" />,
      title: "Participate in langar",
      description: "Join the community meal (langar) - it's open to everyone and free. This is a beautiful tradition that promotes equality and community bonding.",
      category: "Welcome",
      details: "Sit on the floor with others to experience true equality"
    },
    {
      icon: <CheckCircle className="w-6 h-6" />,
      title: "Ask questions respectfully",
      description: "Feel free to ask questions about Sikh practices and beliefs. The community is happy to share knowledge and help you understand our traditions.",
      category: "Welcome",
      details: "Approach volunteers or community members politely"
    },
    {
      icon: <CheckCircle className="w-6 h-6" />,
      title: "Photography guidelines",
      description: "Ask permission before taking photos, especially during prayers. Some areas may have restrictions to maintain the spiritual atmosphere.",
      category: "Respectful",
      details: "Flash photography is generally not allowed"
    }
  ]

  const whatToExpect = [
    {
      icon: <Heart className="w-8 h-8" />,
      title: "Warm Welcome",
      description: "You'll be greeted with warmth and hospitality by our community members. Sikhs believe in treating all visitors as honored guests.",
      color: "from-red-500 to-pink-500",
      details: "Expect smiles, handshakes, and genuine interest in your visit"
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Community Atmosphere",
      description: "Experience the sense of community and togetherness that defines Sikh culture. You'll see people of all ages and backgrounds coming together.",
      color: "from-blue-500 to-cyan-500",
      details: "Observe how everyone works together in service and prayer"
    },
    {
      icon: <BookOpen className="w-8 h-8" />,
      title: "Spiritual Learning",
      description: "Learn about Sikh philosophy, values, and way of life through observation and interaction. The atmosphere is conducive to spiritual growth.",
      color: "from-green-500 to-emerald-500",
      details: "Listen to kirtan and observe prayer practices"
    },
    {
      icon: <Calendar className="w-8 h-8" />,
      title: "Cultural Experience",
      description: "Immerse yourself in Sikh culture, music (kirtan), and traditions. Experience the rich heritage that has been preserved for generations.",
      color: "from-purple-500 to-violet-500",
      details: "Participate in cultural events and celebrations"
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: "Safe Environment",
      description: "Feel completely safe and secure in our Gurdwara. Sikh values emphasize protection of all visitors and maintaining a peaceful atmosphere.",
      color: "from-orange-500 to-red-500",
      details: "Security measures ensure everyone's safety"
    },
    {
      icon: <Globe className="w-8 h-8" />,
      title: "Interfaith Harmony",
      description: "Experience how Sikhism promotes understanding between different faiths. Our Gurdwara welcomes people from all religious backgrounds.",
      color: "from-teal-500 to-blue-500",
      details: "Learn about Sikh principles of religious tolerance"
    }
  ]

  const prayerTimes = [
    {
      time: "5:00 AM",
      prayer: "Morning Prayer (Amrit Vela)",
      description: "Early morning meditation and prayers - the most auspicious time for spiritual practice",
      activities: ["Meditation", "Gurbani recitation", "Individual prayers", "Spiritual reflection"]
    },
    {
      time: "7:00 AM",
      prayer: "Morning Kirtan",
      description: "Devotional music and hymns to start the day with divine connection",
      activities: ["Kirtan performance", "Community singing", "Spiritual awakening", "Morning blessings"]
    },
    {
      time: "12:00 PM",
      prayer: "Noon Prayer",
      description: "Midday prayers and langar service for spiritual nourishment",
      activities: ["Noon prayers", "Langar preparation", "Community service", "Midday reflection"]
    },
    {
      time: "6:00 PM",
      prayer: "Evening Prayer",
      description: "Evening prayers and community gathering to end the day in gratitude",
      activities: ["Evening prayers", "Community gathering", "Evening kirtan", "Gratitude practice"]
    },
    {
      time: "8:00 PM",
      prayer: "Night Prayer",
      description: "Closing prayers for the day and preparation for peaceful rest",
      activities: ["Night prayers", "Daily reflection", "Peaceful closure", "Rest preparation"]
    }
  ]

  const transportation = [
    {
      icon: <Car className="w-8 h-8" />,
      title: "By Car",
      description: "Free parking available on-site. Located near major highways for easy access from anywhere in the Dallas-Fort Worth area.",
      details: "From Dallas: Take I-75 N, exit at Arapaho Rd, turn right on Abrams Rd. From Plano: Take US-75 S, exit at Arapaho Rd, turn left on Abrams Rd.",
      color: "from-blue-500 to-cyan-500"
    },
    {
      icon: <Bus className="w-8 h-8" />,
      title: "By Bus",
      description: "DART bus routes serve the area with regular service. Check DART website for specific routes and schedules.",
      details: "Nearest bus stop: Abrams Rd & Arapaho Rd (Route 23). Additional routes available on nearby streets.",
      color: "from-green-500 to-emerald-500"
    },
    {
      icon: <Train className="w-8 h-8" />,
      title: "By Train",
      description: "DART light rail Red Line serves Richardson with frequent service. Transfer to bus for the final leg of your journey.",
      details: "Nearest station: Arapaho Center Station. From there, take bus Route 23 to Abrams Rd & Arapaho Rd.",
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
      quote: "ਗੁਰਮੁਖਿ ਨਾਦੰ ਗੁਰਮੁਖਿ ਵੇਦੰ ਗੁਰਮੁਖਿ ਰਹਿਆ ਸਮਾਈ ॥",
      translation: "Through the Guru's wisdom, we understand the divine sound; through the Guru's wisdom, we comprehend the Vedas; through the Guru's wisdom, we merge in the Divine.",
      source: "Guru Granth Sahib Ji, Ang 2",
      meaning: "Visiting a Gurdwara with an open mind allows us to receive spiritual wisdom and understanding."
    },
    {
      quote: "ਸੇਵਾ ਕਰਤ ਹੋਇ ਨਿਹਕਾਮੀ ॥ ਤਿਸ ਕਉ ਹੋਤ ਪਰਾਪਤਿ ਸੁਆਮੀ ॥",
      translation: "One who performs selfless service without any desire for reward, attains the Lord Master.",
      source: "Guru Granth Sahib Ji, Ang 286",
      meaning: "Participating in langar and community service helps us experience the joy of selfless giving."
    }
  ]

  const visitorTips = [
    {
      title: "Before You Visit",
      icon: <Eye className="w-6 h-6" />,
      tips: [
        "Research basic Sikh customs and beliefs to show respect",
        "Plan to arrive 15-30 minutes before prayer time for orientation",
        "Bring a head covering (scarf or hat) if you have one",
        "Wear comfortable, modest clothing that covers shoulders and knees",
        "Bring an open mind and respectful attitude"
      ]
    },
    {
      title: "During Your Visit",
      icon: <Heart className="w-6 h-6" />,
      tips: [
        "Follow the lead of other visitors and community members",
        "Don't hesitate to ask questions respectfully",
        "Participate in langar (community meal) to experience equality",
        "Take time to observe and reflect on the spiritual atmosphere",
        "Show respect during prayers and ceremonies"
      ]
    },
    {
      title: "After Your Visit",
      icon: <Globe className="w-6 h-6" />,
      tips: [
        "Reflect on what you learned about Sikh values and culture",
        "Share your positive experience with others",
        "Consider returning for special events or festivals",
        "Learn more about Sikhism through books and online resources",
        "Build bridges of understanding with the Sikh community"
      ]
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
              Visitor's <span className="text-gradient">Guide</span>
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-4xl mx-auto leading-relaxed">
              Welcome to our Gurdwara! This comprehensive guide will help you understand what to expect, 
              how to prepare, and how to make the most of your visit. Whether you're a first-time visitor 
              or returning guest, we want your experience to be meaningful and comfortable.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Quick Info */}
      <section className="section-padding bg-white dark:bg-gray-800">
        <div className="container-custom">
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
              <Clock className="w-12 h-12 text-accent-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">Hours</h3>
              <p className="text-gray-600 dark:text-gray-400">
                Open daily<br />
                5:00 AM - 9:00 PM
              </p>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              viewport={{ once: true }}
              className="text-center p-6 rounded-xl bg-gradient-to-br from-yellow-50 to-yellow-100 dark:from-yellow-900/20 dark:to-yellow-800/20"
            >
              <Phone className="w-12 h-12 text-yellow-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">Contact</h3>
              <p className="text-gray-600 dark:text-gray-400">(972) 235-3388</p>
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
              Wisdom for Visitors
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

      {/* What to Expect */}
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
              What to Expect
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
              Your visit will be filled with warmth, spirituality, and cultural enrichment. 
              Here's what makes our Gurdwara a special place for all visitors.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {whatToExpect.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group"
              >
                <div className="card p-6 text-center h-full group-hover:scale-105 transition-transform duration-300">
                  <div className={`w-16 h-16 bg-gradient-to-r ${item.color} rounded-full flex items-center justify-center text-white mx-auto mb-4 group-hover:shadow-lg transition-shadow duration-300`}>
                    {item.icon}
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                    {item.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 mb-4">
                    {item.description}
                  </p>
                  <div className="text-sm text-gray-500 dark:text-gray-500 bg-gray-50 dark:bg-gray-700 p-3 rounded-lg">
                    {item.details}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Etiquette Guide */}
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
              Visitor Etiquette
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
              Guidelines to ensure a respectful and meaningful visit. These practices show respect 
              for our spiritual traditions and help create a harmonious environment for all.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {etiquette.map((item, index) => (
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
                      {item.icon}
                    </div>
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                      item.category === "Required" 
                        ? "bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400"
                        : item.category === "Respectful"
                        ? "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400"
                        : "bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400"
                    }`}>
                      {item.category}
                    </span>
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                    {item.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 mb-3">
                    {item.description}
                  </p>
                  <div className="text-sm text-gray-500 dark:text-gray-500 bg-gray-50 dark:bg-gray-700 p-3 rounded-lg">
                    <strong>Note:</strong> {item.details}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Prayer Times */}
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
              Daily Prayer Schedule
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
              Join us for daily prayers and spiritual activities. Each prayer time offers a unique 
              opportunity for spiritual connection and community participation.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {prayerTimes.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group"
              >
                <div className="card p-6 text-center h-full group-hover:scale-105 transition-transform duration-300">
                  <div className="w-16 h-16 bg-gradient-to-r from-gold-500 to-yellow-500 rounded-full flex items-center justify-center text-white mx-auto mb-4 group-hover:shadow-lg transition-shadow duration-300">
                    <Clock className="w-8 h-8" />
                  </div>
                  <div className="text-2xl font-bold text-gold-600 mb-2">
                    {item.time}
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                    {item.prayer}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 mb-4">
                    {item.description}
                  </p>
                  <div className="space-y-2">
                    <p className="text-sm font-medium text-gray-700 dark:text-gray-300">Activities:</p>
                    <ul className="space-y-1">
                      {item.activities.map((activity, idx) => (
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

      {/* Transportation */}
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
              Getting Here
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
              Multiple transportation options to reach our Gurdwara. We're conveniently located 
              in Richardson with easy access from throughout the Dallas-Fort Worth metroplex.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {transportation.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group"
              >
                <div className="card p-6 text-center h-full group-hover:scale-105 transition-transform duration-300">
                  <div className={`w-16 h-16 bg-gradient-to-r ${item.color} rounded-full flex items-center justify-center text-white mx-auto mb-4 group-hover:shadow-lg transition-shadow duration-300`}>
                    {item.icon}
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                    {item.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 mb-4">
                    {item.description}
                  </p>
                  <div className="text-sm text-gray-500 dark:text-gray-500 bg-gray-50 dark:bg-gray-700 p-3 rounded-lg">
                    <strong>Directions:</strong> {item.details}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Tips for First-Time Visitors */}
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
              Tips for First-Time Visitors
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
              Make the most of your first visit with these helpful suggestions. Remember, 
              everyone was a first-time visitor once, and our community is here to help you feel welcome.
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-3 gap-12">
            {visitorTips.map((section, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
                className="space-y-6"
              >
                <div className="card p-6">
                  <div className="flex items-center mb-4">
                    <div className="w-12 h-12 bg-gradient-to-r from-primary-500 to-accent-500 rounded-full flex items-center justify-center text-white mr-4">
                      {section.icon}
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                      {section.title}
                    </h3>
                  </div>
                  <ul className="space-y-3 text-gray-600 dark:text-gray-400">
                    {section.tips.map((tip, idx) => (
                      <li key={idx} className="flex items-start space-x-3">
                        <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                        <span>{tip}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-gradient-to-r from-primary-600 to-accent-600">
        <div className="container-custom text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
              Ready to Visit?
            </h2>
            <p className="text-xl text-primary-100 mb-8 max-w-3xl mx-auto">
              We look forward to welcoming you to our Gurdwara. If you have any questions 
              or need assistance planning your visit, please don't hesitate to contact us. 
              Remember, all are welcome regardless of background or beliefs.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="tel:+19722353388" className="bg-white text-primary-600 hover:bg-gray-100 font-semibold py-3 px-8 rounded-lg transition-colors duration-300">
                Call Us
              </a>
              <a href="/contact" className="border-2 border-white text-white hover:bg-white hover:text-primary-600 font-semibold py-3 px-8 rounded-lg transition-colors duration-300">
                Contact Form
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

export default VisitorsGuide
