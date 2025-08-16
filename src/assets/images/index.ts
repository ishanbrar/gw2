// Centralized asset management for the GSS of NT website
// This file imports and exports all images for easy use throughout the website

// Hero Images
export const heroImages = {
  main: '/src/assets/images/hero/hero-main.jpg',
  gurdwara: '/src/assets/images/hero/gurdwara-exterior.jpg',
  community: '/src/assets/images/hero/community-gathering.jpg',
  prayer: '/src/assets/images/hero/prayer-hall.jpg',
  langar: '/src/assets/images/hero/langar-service.jpg'
}

// About Page Images
export const aboutImages = {
  gurdwara: '/src/assets/images/about/gurdwara-building.jpg',
  langar: '/src/assets/images/about/langar-hall.jpg',
  prayer: '/src/assets/images/about/prayer-hall.jpg',
  community: '/src/assets/images/about/community-service.jpg',
  exterior: '/src/assets/images/about/gurdwara-exterior.jpg',
  committee: '/src/assets/images/about/committee.jpg',
  volunteers: '/src/assets/images/about/volunteers.jpg'
}

// Gurdwara Images
export const gurdwaraImages = {
  exterior: '/src/assets/images/gurdwara/exterior.jpg',
  interior: '/src/assets/images/gurdwara/interior.jpg',
  prayerHall: '/src/assets/images/gurdwara/prayer-hall.jpg',
  langarHall: '/src/assets/images/gurdwara/langar-hall.jpg',
  entrance: '/src/assets/images/gurdwara/entrance.jpg',
  parking: '/src/assets/images/gurdwara/parking.jpg',
  grounds: '/src/assets/images/gurdwara/grounds.jpg',
  library: '/src/assets/images/gurdwara/library.jpg'
}

// Event Images
export const eventImages = {
  vaisakhi: '/src/assets/images/events/vaisakhi.jpg',
  gurpurab: '/src/assets/images/events/gurpurab.jpg',
  diwali: '/src/assets/images/events/diwali.jpg',
  community: '/src/assets/images/events/community-gathering.jpg',
  youth: '/src/assets/images/events/youth-activities.jpg',
  kirtan: '/src/assets/images/events/kirtan.jpg',
  langar: '/src/assets/images/events/langar-service.jpg',
  nagarKirtan: '/src/assets/images/events/nagar-kirtan.jpg'
}

// People Images
export const peopleImages = {
  committee: '/src/assets/images/people/committee.jpg',
  volunteers: '/src/assets/images/people/volunteers.jpg',
  youth: '/src/assets/images/people/youth-group.jpg',
  families: '/src/assets/images/people/families.jpg',
  granthi: '/src/assets/images/people/granthi.jpg',
  raagis: '/src/assets/images/people/raagis.jpg',
  children: '/src/assets/images/people/children.jpg'
}

// Icon Images
export const iconImages = {
  logo: '/src/assets/images/icons/gss-logo.png',
  favicon: '/src/assets/images/icons/favicon.ico',
  social: '/src/assets/images/icons/social-icons.png',
  khanda: '/src/assets/images/icons/khanda.png',
  ekOnkar: '/src/assets/images/icons/ek-onkar.png'
}

// Historical Images (for Museum page)
export const historicalImages = {
  goldenTemple: '/src/assets/images/historical/golden-temple.jpg',
  historicalEvents: '/src/assets/images/historical/events.jpg',
  memorials: '/src/assets/images/historical/memorials.jpg',
  sikhHistory: '/src/assets/images/historical/sikh-history.jpg',
  gurus: '/src/assets/images/historical/gurus.jpg'
}

// Camp Images
export const campImages = {
  activities: '/src/assets/images/camp/activities.jpg',
  group: '/src/assets/images/camp/group.jpg',
  learning: '/src/assets/images/camp/learning.jpg',
  sports: '/src/assets/images/camp/sports.jpg',
  cultural: '/src/assets/images/camp/cultural.jpg',
  meals: '/src/assets/images/camp/meals.jpg'
}

// Default placeholder images (fallback)
export const placeholderImages = {
  hero: 'https://via.placeholder.com/1200x600/1f2937/ffffff?text=GSS+of+NT',
  card: 'https://via.placeholder.com/400x300/374151/ffffff?text=Image',
  square: 'https://via.placeholder.com/300x300/4b5563/ffffff?text=Image',
  wide: 'https://via.placeholder.com/800x400/6b7280/ffffff?text=Image',
  portrait: 'https://via.placeholder.com/300x400/6b7280/ffffff?text=Image'
}

// Export all images for easy access
export const allImages = {
  ...heroImages,
  ...aboutImages,
  ...gurdwaraImages,
  ...eventImages,
  ...peopleImages,
  ...iconImages,
  ...historicalImages,
  ...campImages,
  ...placeholderImages
}

// Helper function to get image with fallback
export const getImage = (imagePath: string, fallback?: string) => {
  return imagePath || fallback || placeholderImages.card
}

// Helper function to get optimized image path
export const getOptimizedImage = (imagePath: string, size: 'small' | 'medium' | 'large' = 'medium') => {
  // This can be enhanced with image optimization logic
  return imagePath
}

// Helper function to check if image exists (for conditional rendering)
export const hasImage = (imagePath: string) => {
  // This can be enhanced with actual image existence checking
  return imagePath && imagePath !== ''
}
