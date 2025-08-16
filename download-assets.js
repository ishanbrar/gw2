#!/usr/bin/env node

/**
 * Asset Download Script for GSS of NT Website
 * This script helps download images from gssofnt.com and organize them
 */

const fs = require('fs');
const path = require('path');
const https = require('https');
const http = require('http');

// Create directories if they don't exist
const directories = [
  'src/assets/images/hero',
  'src/assets/images/about',
  'src/assets/images/gurdwara',
  'src/assets/images/events',
  'src/assets/images/people',
  'src/assets/images/icons',
  'src/assets/images/camp',
  'src/assets/images/historical'
];

directories.forEach(dir => {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
    console.log(`✅ Created directory: ${dir}`);
  }
});

// Asset mapping - you can update these URLs with actual gssofnt.com image URLs
const assetsToDownload = {
  // Hero Images
  'src/assets/images/hero/hero-main.jpg': 'https://gssofnt.com/images/hero-main.jpg',
  'src/assets/images/hero/gurdwara-exterior.jpg': 'https://gssofnt.com/images/gurdwara-exterior.jpg',
  'src/assets/images/hero/community-gathering.jpg': 'https://gssofnt.com/images/community-gathering.jpg',
  
  // About Images
  'src/assets/images/about/gurdwara-building.jpg': 'https://gssofnt.com/images/gurdwara-building.jpg',
  'src/assets/images/about/langar-hall.jpg': 'https://gssofnt.com/images/langar-hall.jpg',
  'src/assets/images/about/prayer-hall.jpg': 'https://gssofnt.com/images/prayer-hall.jpg',
  'src/assets/images/about/volunteers.jpg': 'https://gssofnt.com/images/volunteers.jpg',
  
  // Gurdwara Images
  'src/assets/images/gurdwara/exterior.jpg': 'https://gssofnt.com/images/exterior.jpg',
  'src/assets/images/gurdwara/interior.jpg': 'https://gssofnt.com/images/interior.jpg',
  'src/assets/images/gurdwara/prayer-hall.jpg': 'https://gssofnt.com/images/prayer-hall.jpg',
  'src/assets/images/gurdwara/langar-hall.jpg': 'https://gssofnt.com/images/langar-hall.jpg',
  
  // Event Images
  'src/assets/images/events/vaisakhi.jpg': 'https://gssofnt.com/images/vaisakhi.jpg',
  'src/assets/images/events/gurpurab.jpg': 'https://gssofnt.com/images/gurpurab.jpg',
  'src/assets/images/events/diwali.jpg': 'https://gssofnt.com/images/diwali.jpg',
  'src/assets/images/events/youth-activities.jpg': 'https://gssofnt.com/images/youth-activities.jpg',
  
  // People Images
  'src/assets/images/people/committee.jpg': 'https://gssofnt.com/images/committee.jpg',
  'src/assets/images/people/volunteers.jpg': 'https://gssofnt.com/images/volunteers.jpg',
  'src/assets/images/people/youth-group.jpg': 'https://gssofnt.com/images/youth-group.jpg',
  'src/assets/images/people/families.jpg': 'https://gssofnt.com/images/families.jpg',
  
  // Icons
  'src/assets/images/icons/gss-logo.png': 'https://gssofnt.com/images/logo.png',
  'src/assets/images/icons/favicon.ico': 'https://gssofnt.com/favicon.ico'
};

function downloadFile(url, filepath) {
  return new Promise((resolve, reject) => {
    const protocol = url.startsWith('https:') ? https : http;
    
    protocol.get(url, (response) => {
      if (response.statusCode !== 200) {
        reject(new Error(`Failed to download ${url}: ${response.statusCode}`));
        return;
      }
      
      const fileStream = fs.createWriteStream(filepath);
      response.pipe(fileStream);
      
      fileStream.on('finish', () => {
        fileStream.close();
        console.log(`✅ Downloaded: ${filepath}`);
        resolve();
      });
      
      fileStream.on('error', (err) => {
        fs.unlink(filepath, () => {}); // Delete partial file
        reject(err);
      });
    }).on('error', reject);
  });
}

async function downloadAllAssets() {
  console.log('🚀 Starting asset download from gssofnt.com...\n');
  
  for (const [filepath, url] of Object.entries(assetsToDownload)) {
    try {
      await downloadFile(url, filepath);
    } catch (error) {
      console.log(`❌ Failed to download ${filepath}: ${error.message}`);
      console.log(`   URL: ${url}`);
      console.log(`   This is expected if the URL doesn't exist yet.\n`);
    }
  }
  
  console.log('\n🎉 Asset download process completed!');
  console.log('\n📝 Next steps:');
  console.log('1. Update the URLs in this script with actual gssofnt.com image URLs');
  console.log('2. Run the script again: node download-assets.js');
  console.log('3. Or manually copy images to the directories');
}

// Run the download process
downloadAllAssets().catch(console.error);

