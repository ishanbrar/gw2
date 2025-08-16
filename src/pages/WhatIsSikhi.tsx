import React from 'react'
import { motion } from 'framer-motion'
import { Crown, Sword, Flower, Compass, Sun, Moon, CheckCircle } from 'lucide-react'

const WhatIsSikhi: React.FC = () => {
  const gurus = [
    {
      name: "Guru Nanak Dev Ji",
      years: "1469-1539",
      description: "Founder of Sikhi, established the foundation of Sikh philosophy and the concept of Ik Onkar (One God).",
      teachings: ["Equality of all humans", "Service to humanity", "Honest living", "Meditation on God's name"],
      icon: <Crown className="w-8 h-8 text-gold-500" />
    },
    {
      name: "Guru Angad Dev Ji",
      years: "1504-1552",
      description: "Developed the Gurmukhi script and established the langar (community kitchen) system.",
      teachings: ["Education and literacy", "Community service", "Physical fitness", "Discipline"],
      icon: <Sword className="w-8 h-8 text-gold-500" />
    },
    {
      name: "Guru Amar Das Ji",
      years: "1479-1574",
      description: "Established the Manji system for spreading Sikhi and emphasized equality between men and women.",
      teachings: ["Gender equality", "Social reform", "Pilgrimage to holy places", "Community organization"],
      icon: <Flower className="w-8 h-8 text-gold-500" />
    },
    {
      name: "Guru Ram Das Ji",
      years: "1534-1581",
      description: "Founded the city of Amritsar and established the Harmandir Sahib (Golden Temple).",
      teachings: ["City building", "Sacred architecture", "Community development", "Spiritual leadership"],
      icon: <Compass className="w-8 h-8 text-gold-500" />
    },
    {
      name: "Guru Arjan Dev Ji",
      years: "1563-1606",
      description: "Compiled the Adi Granth and built the Golden Temple. First Sikh martyr.",
      teachings: ["Scripture compilation", "Martyrdom", "Sacred construction", "Spiritual unity"],
      icon: <Sun className="w-8 h-8 text-gold-500" />
    },
    {
      name: "Guru Hargobind Sahib Ji",
      years: "1595-1644",
      description: "Established the concept of Miri-Piri (temporal and spiritual power) and built the Akal Takht.",
      teachings: ["Defense of faith", "Political leadership", "Spiritual authority", "Warrior saint"],
      icon: <Moon className="w-8 h-8 text-gold-500" />
    },
    {
      name: "Guru Har Rai Sahib Ji",
      years: "1621-1661",
      description: "Maintained the Sikh army and established medical clinics for the poor.",
      teachings: ["Healthcare", "Military readiness", "Compassion", "Service"],
      icon: <CheckCircle className="w-8 h-8 text-gold-500" />
    },
    {
      name: "Guru Har Krishan Sahib Ji",
      years: "1656-1664",
      description: "Youngest Guru who served humanity during a smallpox epidemic.",
      teachings: ["Selfless service", "Healing", "Youth leadership", "Sacrifice"],
      icon: <Crown className="w-8 h-8 text-gold-500" />
    },
    {
      name: "Guru Tegh Bahadur Sahib Ji",
      years: "1621-1675",
      description: "Sacrificed his life to protect religious freedom for all faiths.",
      teachings: ["Religious freedom", "Martyrdom", "Protection of rights", "Courage"],
      icon: <Sword className="w-8 h-8 text-gold-500" />
    },
    {
      name: "Guru Gobind Singh Ji",
      years: "1666-1708",
      description: "Established the Khalsa, created the Five Ks, and compiled the final Guru Granth Sahib.",
      teachings: ["Khalsa creation", "Five Ks", "Final scripture", "Eternal Guru"],
      icon: <Flower className="w-8 h-8 text-gold-500" />
    }
  ]

  const fiveKs = [
    {
      name: "Kesh",
      meaning: "Uncut hair",
      significance: "Symbol of acceptance of God's will and natural form",
      description: "Represents the natural form given by God and the acceptance of divine will. It's a visible sign of Sikh identity and commitment to the faith."
    },
    {
      name: "Kangha",
      meaning: "Wooden comb",
      significance: "Cleanliness and order",
      description: "Maintains clean, well-groomed hair and symbolizes the importance of cleanliness, order, and discipline in life."
    },
    {
      name: "Kara",
      meaning: "Steel bracelet",
      significance: "Unity with God and community",
      description: "Worn on the right wrist, it's a constant reminder of God's presence and the unity of the Sikh community."
    },
    {
      name: "Kachera",
      meaning: "Cotton undergarments",
      significance: "Modesty and self-control",
      description: "Represents modesty, self-control, and the commitment to living a pure and disciplined life."
    },
    {
      name: "Kirpan",
      meaning: "Ceremonial sword",
      significance: "Defense of truth and protection of the weak",
      description: "Symbolizes the duty to protect the innocent and fight against injustice, representing courage and commitment to righteousness."
    }
  ]

  const festivals = [
    {
      name: "Gurpurab",
      description: "Birth anniversaries of the Gurus",
      activities: ["Kirtan (devotional singing)", "Katha (scriptural discourse)", "Langar (community meal)", "Processions"],
      significance: "Celebration of the Gurus' teachings and their contributions to humanity"
    },
    {
      name: "Vaisakhi",
      description: "Spring harvest festival and Khalsa creation",
      activities: ["Nagar Kirtan (parade)", "Amrit Sanchar (initiation)", "Community celebrations", "Agricultural thanksgiving"],
      significance: "Marks the creation of the Khalsa by Guru Gobind Singh Ji in 1699"
    },
    {
      name: "Diwali",
      description: "Festival of lights and Bandi Chhor Divas",
      activities: ["Illumination of Gurdwaras", "Fireworks", "Community gatherings", "Historical remembrance"],
      significance: "Celebrates the release of Guru Hargobind Sahib Ji and 52 princes from imprisonment"
    },
    {
      name: "Hola Mohalla",
      description: "Martial arts display and community gathering",
      activities: ["Gatka (martial arts)", "Horse riding", "Poetry recitation", "Community feasts"],
      significance: "Established by Guru Gobind Singh Ji to demonstrate martial skills and community unity"
    },
    {
      name: "Maghi",
      description: "Commemoration of the Chali Mukte (40 liberated ones)",
      activities: ["Bathing in sacred waters", "Community prayers", "Historical remembrance", "Langar"],
      significance: "Honors the 40 Sikhs who sacrificed their lives in the Battle of Muktsar"
    }
  ]

  const quotes = [
    {
      quote: "ਜਿਨਾ ਗੁਰੁ ਨਾਹੀ ਤਿਨਾ ਭਰਮੁ ਨ ਜਾਇ ॥",
      transliteration: "Jinaa gur naahee tinaa bharam na jaai",
      translation: "Those who have no Guru, their doubts do not depart.",
      source: "Guru Granth Sahib Ji, Ang 2"
    },
    {
      quote: "ਗੁਰ ਪਰਸਾਦੀ ਜਾਣੀਐ ਸਭੁ ਕਿਛੁ ਗੁਰ ਤੇ ਜਾਣੁ ॥",
      transliteration: "Gur parsaadee jaaneeai sabh kichh gur tay jaan",
      translation: "By Guru's Grace, one comes to know everything; the Guru knows everything.",
      source: "Guru Granth Sahib Ji, Ang 2"
    },
    {
      quote: "ਜਿਸੁ ਸਿਮਰਤਿ ਸੁਖੁ ਹੋਵੈ ਸੰਸਾਰੇ ॥",
      transliteration: "Jis simrat sukh hovai sansaare",
      translation: "Remembering whom, peace comes to the world.",
      source: "Guru Granth Sahib Ji, Ang 2"
    },
    {
      quote: "ਗੁਰਮੁਖਿ ਨਾਦੰ ਗੁਰਮੁਖਿ ਵੇਦੰ ਗੁਰਮੁਖਿ ਰਹਿਆ ਸਮਾਈ ॥",
      transliteration: "Guramukh naadan guramukh vaydan guramukh rahi-aa samaa-ee",
      translation: "The Gurmukh knows the sound current, the Gurmukh knows the Vedas, the Gurmukh is absorbed in the Lord.",
      source: "Guru Granth Sahib Ji, Ang 2"
    },
    {
      quote: "ਜਿਨਾ ਗੁਰੁ ਨਾਹੀ ਤਿਨਾ ਭਰਮੁ ਨ ਜਾਇ ॥",
      transliteration: "Jinaa gur naahee tinaa bharam na jaai",
      translation: "Those who have no Guru, their doubts do not depart.",
      source: "Guru Granth Sahib Ji, Ang 2"
    }
  ]

  const sikhPrinciples = [
    {
      principle: "Ik Onkar",
      meaning: "One God",
      description: "The fundamental belief in one universal God who is formless, timeless, and present everywhere."
    },
    {
      principle: "Naam Japna",
      meaning: "Meditation on God's Name",
      description: "Constant remembrance and meditation on God's name to achieve spiritual enlightenment."
    },
    {
      principle: "Kirat Karni",
      meaning: "Honest Living",
      description: "Earning one's livelihood through honest work and avoiding exploitation of others."
    },
    {
      principle: "Vand Chakna",
      meaning: "Sharing with Others",
      description: "Sharing one's earnings with those in need and contributing to community welfare."
    },
    {
      principle: "Seva",
      meaning: "Selfless Service",
      description: "Performing service without expecting anything in return, serving humanity as service to God."
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-custom">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-primary-600 via-primary-700 to-accent-700 overflow-hidden">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="container-custom relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center text-white"
          >
            <h1 className="text-5xl md:text-6xl font-display font-bold mb-6">
              What is Sikhi?
            </h1>
            <p className="text-xl md:text-2xl text-primary-100 max-w-3xl mx-auto">
              Discover the timeless wisdom, rich history, and spiritual teachings of the Sikh faith
            </p>
          </motion.div>
        </div>
      </section>

      {/* Introduction Section */}
      <section className="section-padding">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center max-w-4xl mx-auto mb-16"
          >
            <h2 className="text-4xl font-display font-bold text-gray-900 dark:text-white mb-6">
              Understanding Sikhi
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
              Sikhi is a monotheistic religion founded in the 15th century by Guru Nanak Dev Ji in the Punjab region of South Asia. 
              It emphasizes the equality of all human beings, honest living, and service to humanity. The word "Sikh" means "learner" 
              or "disciple," and Sikhs are those who follow the teachings of the ten Gurus and the Guru Granth Sahib Ji.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Ten Gurus Section */}
      <section className="section-padding bg-gray-50 dark:bg-gray-800">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-display font-bold text-gray-900 dark:text-white mb-6">
              The Ten Gurus
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              From Guru Nanak Dev Ji to Guru Gobind Singh Ji, each Guru contributed uniquely to the development of Sikhi
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {gurus.map((guru, index) => (
              <motion.div
                key={guru.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="card p-6 text-center hover:shadow-xl transition-shadow duration-300"
              >
                <div className="flex justify-center mb-4">
                  {guru.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                  {guru.name}
                </h3>
                <p className="text-sm text-primary-600 dark:text-primary-400 mb-3">
                  {guru.years}
                </p>
                <p className="text-gray-600 dark:text-gray-300 mb-4">
                  {guru.description}
                </p>
                <div className="space-y-2">
                  {guru.teachings.map((teaching, idx) => (
                    <div key={idx} className="text-sm text-gray-500 dark:text-gray-400">
                      • {teaching}
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Five Ks Section */}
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
              The Five Ks (Panj Kakkar)
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              Five articles of faith that identify a Sikh and represent their commitment to the Khalsa
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {fiveKs.map((item, index) => (
              <motion.div
                key={item.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="card p-6"
              >
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                  {item.name}
                </h3>
                <p className="text-primary-600 dark:text-primary-400 font-medium mb-2">
                  {item.meaning}
                </p>
                <p className="text-gray-600 dark:text-gray-300 mb-3">
                  {item.significance}
                </p>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Sikh Principles Section */}
      <section className="section-padding bg-gray-50 dark:bg-gray-800">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-display font-bold text-gray-900 dark:text-white mb-6">
              Core Sikh Principles
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              The fundamental values and principles that guide Sikh life and spirituality
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {sikhPrinciples.map((principle, index) => (
              <motion.div
                key={principle.principle}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="card p-6 text-center"
              >
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                  {principle.principle}
                </h3>
                <p className="text-primary-600 dark:text-primary-400 font-medium mb-3">
                  {principle.meaning}
                </p>
                <p className="text-gray-600 dark:text-gray-300">
                  {principle.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Major Festivals Section */}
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
              Major Sikh Festivals
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              Celebrations that mark important events in Sikh history and bring the community together
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {festivals.map((festival, index) => (
              <motion.div
                key={festival.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="card p-6"
              >
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                  {festival.name}
                </h3>
                <p className="text-gray-600 dark:text-gray-300 mb-4">
                  {festival.description}
                </p>
                <div className="mb-4">
                  <h4 className="font-medium text-gray-900 dark:text-white mb-2">Activities:</h4>
                  <ul className="space-y-1">
                    {festival.activities.map((activity, idx) => (
                      <li key={idx} className="text-sm text-gray-500 dark:text-gray-400">
                        • {activity}
                      </li>
                    ))}
                  </ul>
                </div>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  <strong>Significance:</strong> {festival.significance}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Golden Temple Section */}
      <section className="section-padding bg-gradient-to-br from-gold-50 to-yellow-50 dark:from-gold-900/20 dark:to-yellow-900/20">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-display font-bold text-gray-900 dark:text-white mb-6">
              Harmandir Sahib (Golden Temple)
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              The spiritual and cultural center of Sikhi, located in Amritsar, Punjab
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h3 className="text-2xl font-display font-bold text-gray-900 dark:text-white mb-6">
                Spiritual Significance
              </h3>
              <div className="space-y-4 text-gray-600 dark:text-gray-300">
                <p>
                  The Golden Temple is the holiest Gurdwara in Sikhi, representing the spiritual heart of the faith. 
                  It was designed to be open on all four sides, symbolizing that the Guru's teachings are open to all, 
                  regardless of caste, creed, or background.
                </p>
                <p>
                  The temple is surrounded by the sacred Amrit Sarovar (Pool of Nectar), and the structure itself 
                  represents the synthesis of spiritual and temporal aspects of life, as envisioned by the Gurus.
                </p>
                <p>
                  Every day, thousands of devotees visit to pay their respects, participate in prayers, and partake 
                  in the langar (community meal), which serves as a powerful symbol of equality and community service.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-lg"
            >
              <h4 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                Key Features
              </h4>
              <ul className="space-y-3 text-gray-600 dark:text-gray-300">
                <li className="flex items-start">
                  <CheckCircle className="w-5 h-5 text-gold-500 mt-0.5 mr-3 flex-shrink-0" />
                  <span>Four entrances symbolizing openness to all</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="w-5 h-5 text-gold-500 mt-0.5 mr-3 flex-shrink-0" />
                  <span>Sacred Amrit Sarovar surrounding the temple</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="w-5 h-5 text-gold-500 mt-0.5 mr-3 flex-shrink-0" />
                  <span>Continuous recitation of Guru Granth Sahib Ji</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="w-5 h-5 text-gold-500 mt-0.5 mr-3 flex-shrink-0" />
                  <span>24/7 langar service for all visitors</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="w-5 h-5 text-gold-500 mt-0.5 mr-3 flex-shrink-0" />
                  <span>Historical significance in Sikh history</span>
                </li>
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Spiritual Quotes Section */}
      <section className="section-padding bg-primary-50 dark:bg-primary-900/20">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-display font-bold text-gray-900 dark:text-white mb-6">
              Spiritual Wisdom from Guru Granth Sahib Ji
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              Timeless teachings that guide Sikhs in their spiritual journey
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {quotes.map((quote, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="card p-6 text-center bg-white dark:bg-gray-800"
              >
                <div className="mb-4">
                  <p className="text-lg font-gurmukhi text-primary-600 dark:text-primary-400 mb-2">
                    {quote.quote}
                  </p>
                  <p className="text-sm text-gray-500 dark:text-gray-400 italic">
                    {quote.transliteration}
                  </p>
                </div>
                <p className="text-gray-700 dark:text-gray-300 mb-3">
                  {quote.translation}
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  {quote.source}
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
              Learn More About Sikhi
            </h2>
            <p className="text-xl text-primary-100 mb-8 max-w-3xl mx-auto">
              Visit our Gurdwara to experience the teachings firsthand, participate in prayers, 
              and learn from our community about the beautiful faith of Sikhi.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/how"
                className="btn-secondary bg-white text-primary-600 hover:bg-gray-100"
              >
                Visitor's Guide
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

export default WhatIsSikhi

