import React from 'react'
import { motion } from 'framer-motion'
import { Heart, Shield, Sword, BookOpen, Clock, MapPin, Users, Star, Search } from 'lucide-react'

const SikhHistoryMuseum: React.FC = () => {
  const historicalEvents = [
    {
      year: "1984",
      title: "Operation Blue Star",
      description: "A military operation conducted by the Indian government at Sri Harmandir Sahib (Golden Temple) complex in Amritsar, Punjab.",
      details: [
        "Operation was conducted from June 1-8, 1984",
        "Targeted Sikh activists who had taken refuge in the gurdwara",
        "Resulted in significant damage to the Akal Takht and surrounding structures",
        "Led to widespread outrage in the Sikh community worldwide",
        "Considered a turning point in Sikh-Indian government relations"
      ],
      significance: "This event marked a critical moment in Sikh history, leading to increased political awareness and activism within the community."
    },
    {
      year: "1984",
      title: "Assassination of Prime Minister Indira Gandhi",
      description: "Prime Minister Indira Gandhi was assassinated by her Sikh bodyguards on October 31, 1984.",
      details: [
        "Occurred at her residence in New Delhi",
        "Carried out by two Sikh bodyguards",
        "Immediate trigger for anti-Sikh riots across India",
        "Led to declaration of emergency in Delhi",
        "Resulted in thousands of Sikh deaths in the following days"
      ],
      significance: "This assassination triggered one of the worst communal riots in independent India's history."
    },
    {
      year: "1984",
      title: "Anti-Sikh Riots (November 1984)",
      description: "Widespread violence against Sikhs across India, particularly in Delhi, following the assassination of Indira Gandhi.",
      details: [
        "Riots lasted from October 31 to November 4, 1984",
        "Estimated 3,000-8,000 Sikhs were killed",
        "Worst affected areas were Delhi, Kanpur, and Bokaro",
        "Thousands of Sikh families were displaced",
        "Many Sikh businesses and homes were destroyed"
      ],
      significance: "These riots represented one of the darkest chapters in India's post-independence history and led to significant Sikh migration abroad."
    },
    {
      year: "1984",
      title: "Attack on Gurdwaras and Punjab Blockade",
      description: "Following Operation Blue Star, Indian security forces attacked hundreds of gurdwaras across Punjab and imposed a blockade on the state.",
      details: [
        "Hundreds of gurdwaras were attacked and damaged across Punjab",
        "Security forces entered and desecrated numerous Sikh places of worship",
        "Punjab was completely blockaded with no entry or exit allowed",
        "Communication and media were heavily censored",
        "Thousands of Sikhs were arrested and detained without trial"
      ],
      significance: "This systematic attack on Sikh religious institutions and the blockade demonstrated the government's intent to suppress Sikh identity and resistance."
    },
    {
      year: "1986-1992",
      title: "Punjab Insurgency Period",
      description: "A period of armed conflict between Sikh activists and Indian security forces in Punjab.",
      details: [
        "Peak period of violence was 1986-1992",
        "Involved various Sikh organizations",
        "Led to thousands of casualties on both sides",
        "Resulted in widespread human rights violations",
        "Ended with the decline of militant activities in the mid-1990s"
      ],
      significance: "This period shaped the political and social landscape of Punjab and influenced Sikh diaspora communities globally."
    }
  ]

  const shaheeds = [
    {
      name: "Sant Jarnail Singh Bhindranwale",
      years: "1947-1984",
      role: "Religious leader and activist",
      background: "Born in Rode village, Punjab, he became a prominent religious leader advocating for Sikh rights and autonomy.",
      contributions: [
        "Led the Damdami Taksal religious school",
        "Advocated for implementation of Anandpur Sahib Resolution",
        "Became a symbol of Sikh resistance and identity",
        "His death during Operation Blue Star made him a martyr figure"
      ],
      legacy: "Remains a controversial but significant figure in Sikh history, representing the struggle for Sikh rights and identity."
    },
    {
      name: "General Subeg Singh",
      years: "1931-1984",
      role: "Military strategist and leader",
      background: "A decorated Indian Army officer who joined the Sikh movement and helped organize the defense of Sri Harmandir Sahib.",
      contributions: [
        "Served in the Indian Army with distinction",
        "Helped organize the defense of Sri Harmandir Sahib",
        "Applied military tactics to protect the gurdwara complex",
        "Died defending the sacred gurdwara during Operation Blue Star"
      ],
      legacy: "Remembered for his military expertise and ultimate sacrifice in defense of the Sikh faith."
    },
    {
      name: "Baba Thara Singh",
      years: "1940-1984",
      role: "Religious scholar and leader",
      background: "A respected religious scholar who was present at Sri Harmandir Sahib during Operation Blue Star.",
      contributions: [
        "Led religious services at Sri Harmandir Sahib",
        "Provided spiritual guidance to sangat",
        "Remained at the gurdwara during the military operation",
        "Died defending the sacred gurdwara"
      ],
      legacy: "Honored for his spiritual leadership and commitment to protecting the sanctity of Sri Harmandir Sahib."
    },
    {
      name: "Bhai Amrik Singh",
      years: "1948-1984",
      role: "Student leader and activist",
      background: "President of the All India Sikh Students Federation and a prominent voice for Sikh youth.",
      contributions: [
        "Led the Sikh Students Federation",
        "Organized youth movements for Sikh rights",
        "Advocated for Sikh political and cultural autonomy",
        "Died during Operation Blue Star"
      ],
      legacy: "Remembered as a dynamic youth leader who inspired many Sikh students to become politically active."
    },
    {
      name: "Jaswant Singh Khalra",
      years: "1952-1995",
      role: "Human rights activist and lawyer",
      background: "A prominent Sikh human rights lawyer who exposed the extrajudicial killings and disappearances of thousands of Sikhs in Punjab.",
      contributions: [
        "Documented over 25,000 cases of extrajudicial killings",
        "Exposed the practice of cremating unidentified bodies",
        "Filed cases in the Supreme Court of India",
        "Advocated for justice for victims' families"
      ],
      legacy: "His work brought international attention to human rights violations in Punjab and inspired a generation of human rights activists."
    }
  ]

  const memorials = [
    {
      name: "Gurdwara Shaheed Ganj",
      location: "Amritsar, Punjab",
      description: "A memorial dedicated to the martyrs of Operation Blue Star, located near Sri Harmandir Sahib complex.",
      significance: "Serves as a place of remembrance and prayer for those who sacrificed their lives in 1984."
    },
    {
      name: "Widow Colony",
      location: "Delhi, India",
      description: "A residential area established for Sikh widows who lost their husbands during the 1984 riots.",
      significance: "Symbolizes the long-term impact of the violence and the resilience of the Sikh community."
    },
    {
      name: "Sikh Genocide Memorial",
      location: "Various locations worldwide",
      description: "Memorials established in Sikh communities around the world to remember the victims of 1984.",
      significance: "Ensures that future generations remember the sacrifices and lessons of this period."
    }
  ]

  const lessons = [
    {
      lesson: "Unity in Adversity",
      description: "The Sikh community demonstrated remarkable resilience and unity during these difficult times, supporting each other and rebuilding their lives.",
      application: "This unity continues to inspire Sikh communities worldwide to work together for common goals."
    },
    {
      lesson: "Importance of Education",
      description: "The period highlighted the need for better education about Sikh history and culture to prevent misunderstandings and promote harmony.",
      application: "Educational initiatives have since been established to share Sikh heritage and values."
    },
    {
      lesson: "Non-Violent Advocacy",
      description: "While the period was marked by violence, it also showed the power of peaceful advocacy and political engagement.",
      application: "Modern Sikh activism focuses on peaceful means of achieving rights and recognition."
    },
    {
      lesson: "Global Sikh Identity",
      description: "The events of the 1980s and 1990s led to the strengthening of Sikh identity and community bonds worldwide.",
      application: "Sikh communities globally have become more organized and politically active."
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
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-custom">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-red-600 via-red-700 to-orange-700 overflow-hidden">
        <div className="absolute inset-0 bg-black/30"></div>
        <div className="container-custom relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center text-white"
          >
            <h1 className="text-5xl md:text-6xl font-display font-bold mb-6">
              Sikh History Museum
            </h1>
            <p className="text-xl md:text-2xl text-red-100 max-w-3xl mx-auto">
              Remembering the Shaheeds and Historical Events of the 1980s and 1990s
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
              A Period of Profound Change
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
              The 1980s and 1990s were a transformative period in Sikh history, marked by significant events that shaped 
              the community's identity, politics, and global presence. This museum section honors the memory of those who 
              sacrificed their lives and examines the historical context that led to these events.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Historical Timeline Section */}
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
              Key Historical Events
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              A chronological overview of the major events that defined this period in Sikh history
            </p>
          </motion.div>

          <div className="space-y-8">
            {historicalEvents.map((event, index) => (
              <motion.div
                key={event.year}
                initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                viewport={{ once: true }}
                className={`flex flex-col lg:flex-row gap-8 items-center ${
                  index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'
                }`}
              >
                <div className="lg:w-1/3">
                  <div className="text-center lg:text-left">
                    <div className="inline-flex items-center justify-center w-20 h-20 bg-red-100 dark:bg-red-900/30 rounded-full mb-4">
                      <Clock className="w-10 h-10 text-red-600 dark:text-red-400" />
                    </div>
                    <h3 className="text-3xl font-bold text-red-600 dark:text-red-400 mb-2">
                      {event.year}
                    </h3>
                    <h4 className="text-xl font-semibold text-gray-900 dark:text-white">
                      {event.title}
                    </h4>
                  </div>
                </div>
                <div className="lg:w-2/3">
                  <div className="card p-6">
                    <p className="text-gray-600 dark:text-gray-300 mb-4">
                      {event.description}
                    </p>
                    <div className="mb-4">
                      <h5 className="font-medium text-gray-900 dark:text-white mb-2">Key Details:</h5>
                      <ul className="space-y-1">
                        {event.details.map((detail, idx) => (
                          <li key={idx} className="text-sm text-gray-500 dark:text-gray-400 flex items-start">
                            <span className="text-red-500 mr-2">•</span>
                            {detail}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      <strong>Historical Significance:</strong> {event.significance}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Shaheeds Section */}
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
              Remembering the Shaheeds
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              Honoring those who sacrificed their lives during this turbulent period in Sikh history
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            {shaheeds.map((shaheed, index) => (
              <motion.div
                key={shaheed.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="card p-6"
              >
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 bg-red-100 dark:bg-red-900/30 rounded-full flex items-center justify-center mr-4">
                    <Heart className="w-6 h-6 text-red-600 dark:text-red-400" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                      {shaheed.name}
                    </h3>
                    <p className="text-sm text-red-600 dark:text-red-400">
                      {shaheed.years}
                    </p>
                  </div>
                </div>
                <p className="text-primary-600 dark:text-primary-400 font-medium mb-3">
                  {shaheed.role}
                </p>
                <p className="text-gray-600 dark:text-gray-300 mb-4">
                  {shaheed.background}
                </p>
                <div className="mb-4">
                  <h5 className="font-medium text-gray-900 dark:text-white mb-2">Key Contributions:</h5>
                  <ul className="space-y-1">
                    {shaheed.contributions.map((contribution, idx) => (
                      <li key={idx} className="text-sm text-gray-500 dark:text-gray-400 flex items-start">
                        <span className="text-red-500 mr-2">•</span>
                        {contribution}
                      </li>
                    ))}
                  </ul>
                </div>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  <strong>Legacy:</strong> {shaheed.legacy}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Memorials Section */}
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
              Memorials and Remembrance
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              Places and structures dedicated to remembering the victims and honoring their memory
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {memorials.map((memorial, index) => (
              <motion.div
                key={memorial.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="card p-6 text-center"
              >
                <div className="w-16 h-16 bg-red-100 dark:bg-red-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
                  <MapPin className="w-8 h-8 text-red-600 dark:text-red-400" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                  {memorial.name}
                </h3>
                <p className="text-primary-600 dark:text-primary-400 text-sm mb-3">
                  {memorial.location}
                </p>
                <p className="text-gray-600 dark:text-gray-300 mb-4">
                  {memorial.description}
                </p>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  <strong>Significance:</strong> {memorial.significance}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Lessons Learned Section */}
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
              Lessons and Legacy
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              The enduring lessons from this period and how they continue to shape Sikh communities today
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            {lessons.map((lesson, index) => (
              <motion.div
                key={lesson.lesson}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="card p-6"
              >
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center mr-4">
                    <BookOpen className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                    {lesson.lesson}
                  </h3>
                </div>
                <p className="text-gray-600 dark:text-gray-300 mb-4">
                  {lesson.description}
                </p>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  <strong>Modern Application:</strong> {lesson.application}
                </p>
              </motion.div>
            ))}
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
              Spiritual Wisdom for Reflection
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              Sacred teachings from Guru Granth Sahib Ji that provide guidance and comfort during difficult times
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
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
      <section className="section-padding bg-gradient-to-r from-red-600 to-orange-600">
        <div className="container-custom text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-display font-bold text-white mb-6">
              Remember and Learn
            </h2>
            <p className="text-xl text-red-100 mb-8 max-w-3xl mx-auto">
              As we remember the sacrifices of the past, let us work together to build a future of peace, 
              understanding, and mutual respect. Visit our Gurdwara to learn more about Sikh history and values.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/why"
                className="btn-secondary bg-white text-red-600 hover:bg-gray-100"
              >
                Learn About Sikhi
              </a>
              <a
                href="/contact"
                className="btn-outline border-white text-white hover:bg-white hover:text-red-600"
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

export default SikhHistoryMuseum
