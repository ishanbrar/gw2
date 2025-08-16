# Gurdwara Singh Sabha of North Texas - Modern Website

A modern, sleek, and fully responsive website for the Gurdwara Singh Sabha of North Texas, built with cutting-edge web technologies and designed to provide an expensive, premium feel.

## 🌟 Features

### ✨ Modern Design & UX
- **Premium Visual Design**: Beautiful gradients, smooth animations, and modern UI components
- **Responsive Layout**: Fully responsive design that works perfectly on all devices
- **Dark/Light Mode**: Automatic theme switching with user preference support
- **Smooth Animations**: Framer Motion animations for engaging user experience
- **Professional Typography**: Google Fonts integration with optimal readability

### 🚀 Technical Excellence
- **React 18**: Latest React features with TypeScript support
- **Vite**: Ultra-fast build tool and development server
- **Tailwind CSS**: Utility-first CSS framework for rapid development
- **Framer Motion**: Professional-grade animations and transitions
- **Modern ES6+**: Latest JavaScript features and syntax

### 📱 Mobile-First Approach
- **Responsive Navigation**: Collapsible mobile menu with smooth transitions
- **Touch-Friendly**: Optimized for mobile devices and touch interactions
- **Performance Optimized**: Fast loading times and smooth scrolling
- **Accessibility**: WCAG compliant with proper ARIA labels

### 🏛️ Content & Functionality
- **Home Page**: Hero section, features, testimonials, and call-to-action
- **About Page**: Mission, vision, services, values, and history timeline
- **Sikh History Museum**: Comprehensive information about Sikhism, Gurus, and culture
- **Visitor's Guide**: Practical information for visitors, etiquette, and prayer times
- **Camp Signup**: Youth camp registration with comprehensive forms
- **Contact & Donate**: Contact forms, donation system, and location information

## 🛠️ Technology Stack

### Frontend
- **React 18.2.0** - Modern React with hooks and functional components
- **TypeScript 5.2.2** - Type-safe JavaScript development
- **Vite 5.0.8** - Next-generation frontend tooling
- **Tailwind CSS 3.3.6** - Utility-first CSS framework
- **Framer Motion 10.16.16** - Production-ready motion library

### Development Tools
- **ESLint** - Code linting and quality assurance
- **Prettier** - Code formatting and consistency
- **PostCSS** - CSS processing and optimization
- **Autoprefixer** - Automatic vendor prefixing

### Icons & UI
- **Lucide React** - Beautiful, customizable icons
- **Custom Components** - Reusable, accessible UI components
- **Responsive Grid** - CSS Grid and Flexbox layouts

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd gss-of-nt-website
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Start development server**
   ```bash
   npm run dev
   # or
   yarn dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000`

### Build for Production

```bash
npm run build
# or
yarn build
```

### Preview Production Build

```bash
npm run preview
# or
yarn preview
```

## 📁 Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Header.tsx      # Navigation and header
│   ├── Footer.tsx      # Footer with links and info
│   └── LoadingScreen.tsx # Elegant loading screen
├── contexts/           # React contexts
│   └── ThemeContext.tsx # Theme management
├── pages/              # Page components
│   ├── Home.tsx        # Home page
│   ├── About.tsx       # About page
│   ├── SikhHistoryMuseum.tsx # Sikh history
│   ├── VisitorsGuide.tsx # Visitor information
│   ├── CampSignup.tsx  # Camp registration
│   └── Contact.tsx     # Contact and donation
├── App.tsx             # Main app component
├── main.tsx            # Application entry point
└── index.css           # Global styles and Tailwind
```

## 🎨 Design System

### Color Palette
- **Primary**: Warm orange tones (#f2751a, #e35a0f)
- **Accent**: Cool blue tones (#0ea5e9, #0284c7)
- **Neutral**: Gray scale (#f8fafc to #0f172a)
- **Success**: Green tones (#10b981, #059669)
- **Warning**: Yellow tones (#f59e0b, #d97706)

### Typography
- **Headings**: Playfair Display (serif) for elegant titles
- **Body**: Inter (sans-serif) for optimal readability
- **Gurmukhi**: Noto Sans Gurmukhi for Sikh text

### Components
- **Cards**: Elevated design with hover effects
- **Buttons**: Gradient backgrounds with smooth transitions
- **Forms**: Clean, accessible form elements
- **Navigation**: Sticky header with smooth scrolling

## 📱 Responsive Breakpoints

- **Mobile**: < 640px
- **Tablet**: 640px - 1024px
- **Desktop**: > 1024px
- **Large Desktop**: > 1280px

## ♿ Accessibility Features

- **ARIA Labels**: Proper labeling for screen readers
- **Keyboard Navigation**: Full keyboard accessibility
- **Color Contrast**: WCAG AA compliant color ratios
- **Focus Management**: Clear focus indicators
- **Semantic HTML**: Proper HTML structure and semantics

## 🌐 Browser Support

- **Chrome**: 90+
- **Firefox**: 88+
- **Safari**: 14+
- **Edge**: 90+

## 📊 Performance Features

- **Code Splitting**: Automatic route-based code splitting
- **Lazy Loading**: Images and components loaded on demand
- **Optimized Builds**: Minified and optimized production builds
- **Fast Refresh**: Instant updates during development

## 🔧 Customization

### Theme Configuration
Edit `tailwind.config.js` to customize:
- Colors and color schemes
- Typography and fonts
- Spacing and layout
- Animation durations

### Content Updates
- **Text Content**: Update content in respective page components
- **Images**: Replace images in the `src/assets/images/` directory
- **Contact Info**: Update contact details in components and pages
- **Forms**: Modify form fields and validation in form components

### Styling Changes
- **Global Styles**: Modify `src/index.css` for global changes
- **Component Styles**: Update Tailwind classes in component files
- **Custom CSS**: Add custom CSS classes as needed

## 📝 Content Management

The website includes comprehensive content covering:

### Sikh Culture & History
- Ten Gurus and their teachings
- Five Ks (Panj Kakkar)
- Major Sikh festivals
- Golden Temple information

### Community Services
- Daily prayers and kirtan
- Langar (community kitchen)
- Educational programs
- Youth camps and activities

### Visitor Information
- Location and directions
- Prayer times and schedule
- Visitor etiquette
- Transportation options

## 🚀 Deployment

### Vercel (Recommended)
1. Connect your GitHub repository
2. Vercel will automatically detect the Vite project
3. Deploy with zero configuration

### Netlify
1. Build the project: `npm run build`
2. Upload the `dist` folder to Netlify
3. Configure build settings if needed

### Traditional Hosting
1. Build the project: `npm run build`
2. Upload the `dist` folder to your web server
3. Configure server for SPA routing

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- **Gurdwara Singh Sabha of North Texas** - For the opportunity to serve the community
- **Sikh Community** - For inspiration and cultural guidance
- **Open Source Community** - For the amazing tools and libraries used

## 📞 Support

For technical support or questions about the website:
- **Email**: info@gssofnt.com
- **Phone**: (972) 235-3388
- **Address**: 1201 Abrams Rd, Richardson, TX 75081

---

**ਵਾਹਿਗੁਰੂ ਜੀ ਕਾ ਖਾਲਸਾ । ਵਾਹਿਗੁਰੂ ਜੀ ਕੀ ਫਤਹਿ ।**

*Waheguru Ji Ka Khalsa, Waheguru Ji Ki Fateh*
