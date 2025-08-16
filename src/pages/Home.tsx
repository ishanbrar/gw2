import React from 'react'
import { motion } from 'framer-motion'
import { Users, Clock, MapPin, Heart, Star, Calendar, ArrowRight, Quote } from 'lucide-react'
import { heroImages, eventImages, peopleImages, gurdwaraImages, placeholderImages, getImage } from '@/assets/images'

const Home: React.FC = () => {
  const quickStats = [
    {
      icon: <Users className="w-8 h-8 text-primary-600" />,
      number: "500+",
      label: "Community Members",
      description: "Serving the Sikh community in North Texas"
    },
    {
      icon: <Clock className="w-8 h-8 text-primary-600" />,
      number: "24/7",
      label: "Open for Prayer",
      description: "Always welcoming for spiritual guidance"
    },
    {
      icon: <MapPin className="w-8 h-8 text-primary-600" />,
      number: "1",
      label: "Central Location",
      description: "Conveniently located in Richardson"
    },
    {
      icon: <Heart className="w-8 h-8 text-primary-600" />,
      number: "100%",
      label: "Free Services",
      description: "All services and langar are completely free"
    }
  ]

  const upcomingEvents = [
    {
      title: "Vaisakhi Celebration",
      date: "April 13-14, 2024",
      description: "Join us for the annual Vaisakhi celebration with kirtan, langar, and community festivities.",
      image: getImage(eventImages.vaisakhi, placeholderImages.wide)
    },
    {
      title: "Gurpurab of Guru Nanak Dev Ji",
      date: "November 2024",
      description: "Celebrate the birth anniversary of the founder of Sikhi with special prayers and kirtan.",
      image: getImage(eventImages.gurpurab, placeholderImages.wide)
    },
    {
      title: "Youth Camp",
      date: "Summer 2024",
      description: "Annual youth camp focusing on Sikh values, culture, and community building.",
      image: getImage(eventImages.youth, placeholderImages.wide)
    }
  ]

  const features = [
    {
      icon: <Star className="w-8 h-8 text-gold-500" />,
      title: "Daily Prayers",
      description: "Regular morning and evening prayers with the sangat",
      image: getImage(gurdwaraImages.prayerHall, placeholderImages.square)
    },
    {
      icon: <Heart className="w-8 h-8 text-red-500" />,
      title: "Langar Service",
      description: "Free community kitchen serving meals to all visitors",
      image: getImage(gurdwaraImages.langarHall, placeholderImages.square)
    },
    {
      icon: <Users className="w-8 h-8 text-blue-500" />,
      title: "Community Events",
      description: "Regular cultural and educational programs for all ages",
      image: getImage(eventImages.community, placeholderImages.square)
    }
  ]

  const testimonials = [
    {
      name: "Gurpreet Kaur",
      role: "Community Member",
      content: "The Gurdwara has been a spiritual home for our family. The community here is truly welcoming and supportive.",
      image: getImage(peopleImages.families, placeholderImages.portrait)
    },
    {
      name: "Rajinder Singh",
      role: "Volunteer",
      content: "I've been volunteering here for years. The sense of seva and community is what keeps me coming back.",
      image: getImage(peopleImages.volunteers, placeholderImages.portrait)
    },
    {
      name: "Simran Kaur",
      role: "Youth Member",
      content: "The youth programs here have helped me connect with my Sikh heritage and make lifelong friends.",
      image: getImage(peopleImages.youth, placeholderImages.portrait)
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-custom">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-primary-600 via-primary-700 to-accent-700 overflow-hidden">
        <div className="absolute inset-0 bg-black/40"></div>
        <div className="absolute inset-0">
          <img 
            src={getImage(heroImages.main, placeholderImages.hero)} 
            alt="Gurdwara Singh Sabha of North Texas"
            className="w-full h-full object-cover opacity-30"
          />
        </div>
        <div className="container-custom relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center text-white"
          >
            <h1 className="text-5xl md:text-6xl font-display font-bold mb-6">
              Gurdwara Singh Sabha
            </h1>
            <p className="text-2xl md:text-3xl font-display font-semibold mb-4">
              of North Texas
            </p>
            <p className="text-xl md:text-2xl text-primary-100 max-w-3xl mx-auto mb-8">
              A spiritual and cultural hub for the Sikh community in the Dallas-Fort Worth area
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/how"
                className="btn-secondary bg-white text-primary-600 hover:bg-gray-100"
              >
                Plan Your Visit
              </a>
              <a
                href="/about"
                className="btn-outline border-white text-white hover:bg-white hover:text-primary-600"
              >
                Learn More
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Quick Stats Section */}
      <section className="section-padding bg-white dark:bg-gray-800">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {quickStats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="flex justify-center mb-4">
                  {stat.icon}
                </div>
                <h3 className="text-3xl font-bold text-primary-600 dark:text-primary-400 mb-2">
                  {stat.number}
                </h3>
                <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                  {stat.label}
                </h4>
                <p className="text-gray-600 dark:text-gray-300">
                  {stat.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="section-padding bg-gray-50 dark:bg-gray-900">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-display font-bold text-gray-900 dark:text-white mb-6">
              What We Offer
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              Discover the spiritual and community services available at our Gurdwara
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="card p-6 text-center hover:shadow-xl transition-shadow duration-300"
              >
                <div className="w-24 h-24 bg-gradient-to-br from-primary-100 to-accent-100 dark:from-primary-900/30 dark:to-accent-900/30 rounded-full flex items-center justify-center mx-auto mb-6">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                  {feature.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-300 mb-6">
                  {feature.description}
                </p>
                <div className="w-full h-48 rounded-lg overflow-hidden mb-4">
                  <img 
                    src={feature.image} 
                    alt={feature.title}
                    className="w-full h-full object-cover"
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Upcoming Events Section */}
      <section className="section-padding">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-display font-bold text-gray-900 dark:text-white mb-6">
              Upcoming Events
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              Join us for these special celebrations and community gatherings
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {upcomingEvents.map((event, index) => (
              <motion.div
                key={event.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="card overflow-hidden hover:shadow-xl transition-shadow duration-300"
              >
                <div className="h-48 overflow-hidden">
                  <img 
                    src={event.image} 
                    alt={event.title}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-center text-sm text-primary-600 dark:text-primary-400 mb-3">
                    <Calendar className="w-4 h-4 mr-2" />
                    {event.date}
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                    {event.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-300 mb-4">
                    {event.description}
                  </p>
                  <a
                    href="/camp"
                    className="inline-flex items-center text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 font-medium"
                  >
                    Learn More
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Spiritual Quote Section */}
      <section className="section-padding bg-gradient-to-r from-primary-600 to-accent-600">
        <div className="container-custom text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-6">
              <Quote className="w-10 h-10 text-white" />
            </div>
            <blockquote className="text-2xl md:text-3xl font-display font-semibold text-white mb-6 max-w-4xl mx-auto">
              "ਜਿਨਾ ਗੁਰੁ ਨਾਹੀ ਤਿਨਾ ਭਰਮੁ ਨ ਜਾਇ ॥"
            </blockquote>
            <p className="text-xl text-primary-100 mb-4">
              "Jinaa gur naahee tinaa bharam na jaai"
            </p>
            <p className="text-lg text-primary-100">
              "Those who have no Guru, their doubts do not depart."
            </p>
            <p className="text-sm text-primary-200 mt-4">
              — Guru Granth Sahib Ji, Ang 2
            </p>
          </motion.div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="section-padding bg-gray-50 dark:bg-gray-900">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-display font-bold text-gray-900 dark:text-white mb-6">
              What Our Community Says
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              Hear from members of our sangat about their experiences
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="card p-6 text-center"
              >
                <div className="w-20 h-20 rounded-full overflow-hidden mx-auto mb-4">
                  <img 
                    src={testimonial.image} 
                    alt={testimonial.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <blockquote className="text-gray-600 dark:text-gray-300 mb-4 italic">
                  "{testimonial.content}"
                </blockquote>
                <h4 className="font-semibold text-gray-900 dark:text-white">
                  {testimonial.name}
                </h4>
                <p className="text-sm text-primary-600 dark:text-primary-400">
                  {testimonial.role}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="section-padding bg-gradient-to-r from-primary-600 to-accent-600">
        <div className="container-custom text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-display font-bold text-white mb-6">
              Join Our Community
            </h2>
            <p className="text-xl text-primary-100 mb-8 max-w-3xl mx-auto">
              Experience the warmth of Sikh hospitality, participate in prayers and kirtan, 
              and become part of our growing community.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/how"
                className="btn-secondary bg-white text-primary-600 hover:bg-gray-100"
              >
                Plan Your Visit
              </a>
              <a
                href="/contact"
                className="btn-outline border-white text-white hover:bg-white hover:text-primary-600"
              >
                Contact Us
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

export default Home
