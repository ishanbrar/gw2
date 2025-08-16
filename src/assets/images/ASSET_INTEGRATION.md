# Asset Integration Guide for GSS of NT Website

This guide explains how to integrate your actual assets from gssofnt.com into the website.

## Directory Structure

```
src/assets/images/
├── hero/           # Hero section images
├── about/          # About page images
├── gurdwara/       # Gurdwara building photos
├── events/         # Event and celebration photos
├── people/         # Community and committee photos
├── icons/          # Logos and icons
└── historical/     # Historical and cultural images
```

## Required Images by Page

### 1. Home Page (`/`)
- **Hero Background**: Main hero image (1200x600px recommended)
- **Gurdwara Exterior**: Building exterior shot
- **Community Gathering**: People at events
- **Event Highlights**: Key celebration photos

### 2. About Page (`/about`)
- **Gurdwara Building**: Main building photo
- **Langar Hall**: Community kitchen area
- **Prayer Hall**: Main prayer area
- **Community Service**: Volunteer activities
- **Exterior**: Building from different angles

### 3. What is Sikhi Page (`/why`)
- **Golden Temple**: Sri Harmandir Sahib
- **Cultural Images**: Sikh traditions and practices
- **Historical Photos**: Sikh history and heritage

### 4. Museum Page (`/museum`)
- **Historical Events**: 1980s-1990s photos
- **Memorials**: Remembrance structures
- **Cultural Heritage**: Sikh artifacts and symbols

### 5. Visitor's Guide (`/how`)
- **Entrance**: Gurdwara entrance
- **Prayer Times**: Visual schedule
- **Etiquette**: Visual guides
- **Location**: Maps and directions

### 6. Camp Page (`/camp`)
- **Youth Activities**: Previous camp photos
- **Camp Events**: Activities and gatherings
- **Community**: Youth group photos

### 7. Contact Page (`/contact`)
- **Location**: Gurdwara location photos
- **Contact Info**: Visual contact details
- **Donation**: Donation-related images

## Image Specifications

### Recommended Sizes:
- **Hero Images**: 1200x600px (16:9 ratio)
- **Card Images**: 400x300px (4:3 ratio)
- **Square Images**: 300x300px (1:1 ratio)
- **Wide Images**: 800x400px (2:1 ratio)
- **Thumbnails**: 150x150px (1:1 ratio)

### File Formats:
- **Photos**: JPG/JPEG (for photos)
- **Graphics**: PNG (for logos, icons with transparency)
- **Icons**: SVG (for scalable icons)

### File Naming Convention:
- Use lowercase letters
- Separate words with hyphens
- Include dimensions if needed
- Example: `gurdwara-exterior-1200x600.jpg`

## Integration Steps

### Step 1: Prepare Your Assets
1. Organize your images by category
2. Resize images to recommended dimensions
3. Optimize file sizes (aim for under 500KB for large images)
4. Use consistent naming convention

### Step 2: Add Images to Directories
1. Copy your images to the appropriate directories
2. Ensure file names match the import paths in `index.ts`
3. Update the `index.ts` file if you use different names

### Step 3: Update Components
1. Import images from the assets index
2. Replace placeholder images with real ones
3. Add proper alt text for accessibility
4. Test responsive behavior

### Step 4: Optimize Performance
1. Use appropriate image sizes for different screen sizes
2. Implement lazy loading for better performance
3. Consider using WebP format for modern browsers

## Example Usage

```tsx
import { heroImages, getImage } from '@/assets/images'

// In your component
<img 
  src={heroImages.main} 
  alt="Gurdwara Singh Sabha of North Texas"
  className="w-full h-64 object-cover"
/>

// With fallback
<img 
  src={getImage(heroImages.main, placeholderImages.hero)} 
  alt="Gurdwara building"
/>
```

## Current Placeholder System

The website currently uses placeholder images from placeholder.com. These will be automatically replaced when you add your real assets.

## Next Steps

1. **Add your actual images** to the appropriate directories
2. **Update the import paths** in `src/assets/images/index.ts` if needed
3. **Replace placeholder images** in components with real ones
4. **Test the website** to ensure all images load correctly
5. **Optimize images** for web performance

## Support

If you need help with:
- Image optimization
- Responsive image implementation
- Performance optimization
- Accessibility improvements

Please refer to the main README.md or contact the development team.

