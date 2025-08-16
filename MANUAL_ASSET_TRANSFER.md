# 🖼️ Manual Asset Transfer Guide

## **Step 1: Identify Images on gssofnt.com**

Visit `gssofnt.com` and identify these key images:

### **Hero Section Images (Main Page)**
- [ ] Main gurdwara exterior photo
- [ ] Community gathering photo  
- [ ] Prayer hall interior photo
- [ ] Langar service photo

### **About Page Images**
- [ ] Gurdwara building exterior
- [ ] Langar hall (community kitchen)
- [ ] Prayer hall
- [ ] Volunteers/community service
- [ ] Committee members

### **Gurdwara Building Photos**
- [ ] Building exterior from different angles
- [ ] Main entrance
- [ ] Interior lobby
- [ ] Prayer hall
- [ ] Langar hall
- [ ] Parking area

### **Event Photos**
- [ ] Vaisakhi celebration
- [ ] Gurpurab celebrations
- [ ] Diwali celebrations
- [ ] Youth activities
- [ ] Community gatherings
- [ ] Kirtan programs

### **People Photos**
- [ ] Committee members
- [ ] Volunteers
- [ ] Youth group
- [ ] Families
- [ ] Children in programs

### **Icons & Logos**
- [ ] GSS logo
- [ ] Website favicon
- [ ] Social media icons

## **Step 2: Download Images**

### **Method A: Right-Click Download**
1. Right-click on each image
2. Select "Save image as..."
3. Save with descriptive names (e.g., `gurdwara-exterior.jpg`)

### **Method B: Browser Developer Tools**
1. Right-click → "Inspect Element"
2. Find the `<img>` tag
3. Copy the `src` URL
4. Open in new tab and save

### **Method C: Use the Download Script**
1. Update URLs in `download-assets.js`
2. Run: `node download-assets.js`

## **Step 3: Organize Images by Category**

### **Hero Images** → `src/assets/images/hero/`
```
hero-main.jpg           # Main background
gurdwara-exterior.jpg   # Building exterior
community-gathering.jpg # Community photo
prayer-hall.jpg        # Prayer area
langar-service.jpg     # Langar area
```

### **About Images** → `src/assets/images/about/`
```
gurdwara-building.jpg  # Main building
langar-hall.jpg        # Community kitchen
prayer-hall.jpg        # Prayer area
community-service.jpg  # Service activities
volunteers.jpg         # Volunteer work
committee.jpg          # Committee members
```

### **Gurdwara Images** → `src/assets/images/gurdwara/`
```
exterior.jpg           # Building exterior
interior.jpg           # Building interior
prayer-hall.jpg        # Prayer hall
langar-hall.jpg        # Langar hall
entrance.jpg           # Main entrance
parking.jpg            # Parking area
grounds.jpg            # Building grounds
library.jpg            # Library area
```

### **Event Images** → `src/assets/images/events/`
```
vaisakhi.jpg           # Vaisakhi celebration
gurpurab.jpg           # Guru's birthday
diwali.jpg             # Diwali celebration
community-gathering.jpg # Community events
youth-activities.jpg   # Youth programs
kirtan.jpg             # Kirtan programs
langar-service.jpg     # Langar events
nagar-kirtan.jpg       # Nagar kirtan
```

### **People Images** → `src/assets/images/people/`
```
committee.jpg           # Committee members
volunteers.jpg          # Volunteers
youth-group.jpg         # Youth group
families.jpg            # Community families
granthi.jpg             # Granthi ji
raagis.jpg              # Kirtan performers
children.jpg            # Children in programs
```

### **Icons** → `src/assets/images/icons/`
```
gss-logo.png           # GSS logo
favicon.ico            # Website favicon
social-icons.png       # Social media icons
khanda.png             # Khanda symbol
ek-onkar.png           # Ek Onkar symbol
```

## **Step 4: Image Optimization**

### **Recommended Sizes:**
- **Hero Images**: 1200x600px (16:9 ratio)
- **Card Images**: 400x300px (4:3 ratio)  
- **Square Images**: 300x300px (1:1 ratio)
- **Wide Images**: 800x400px (2:1 ratio)

### **File Formats:**
- **Photos**: JPG/JPEG (better for photos)
- **Graphics**: PNG (better for logos, transparency)
- **Icons**: SVG (scalable, best quality)

### **File Size:**
- Keep under 500KB for web performance
- Use image compression tools if needed

## **Step 5: Test Integration**

1. **Add a few key images first**
2. **Refresh your browser** at `http://localhost:3000`
3. **Check each page** to see images appear
4. **Add more images** as needed

## **Step 6: Troubleshooting**

### **Images Not Appearing?**
- Check file names match exactly
- Ensure images are in correct directories
- Refresh browser cache (Ctrl+F5)
- Check browser console for errors

### **Poor Image Quality?**
- Use higher resolution source images
- Check image dimensions are appropriate
- Ensure file format is correct

### **Slow Loading?**
- Compress large images
- Use appropriate image sizes
- Check file sizes are under 500KB

## **Quick Start Commands**

```bash
# Create all directories
mkdir -p src/assets/images/{hero,about,gurdwara,events,people,icons,camp,historical}

# Check directory structure
find src/assets/images -type d | sort

# Run download script (after updating URLs)
node download-assets.js

# Check website status
curl -s http://localhost:3000 > /dev/null && echo "✅ Website running" || echo "❌ Website has errors"
```

## **🎯 Priority Order**

1. **Start with hero images** (main page background)
2. **Add gurdwara building photos** (exterior, interior)
3. **Include key event photos** (Vaisakhi, Gurpurab)
4. **Add people photos** (committee, volunteers)
5. **Include service area photos** (langar, prayer hall)
6. **Add remaining images** as available

---

**💡 Pro Tip**: Start with 5-10 key images first, then gradually add more. This way you can see the immediate impact and ensure everything is working correctly!

