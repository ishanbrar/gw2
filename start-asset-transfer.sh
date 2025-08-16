#!/bin/bash

echo "🏛️  GSS of NT Asset Transfer Setup"
echo "=================================="
echo ""

# Check if directories exist
echo "📁 Checking directory structure..."
if [ -d "src/assets/images" ]; then
    echo "✅ Asset directories already exist"
else
    echo "❌ Asset directories not found"
    exit 1
fi

# Show current directory structure
echo ""
echo "📂 Current asset directory structure:"
find src/assets/images -type d | sort

echo ""
echo "🚀 Ready to start asset transfer!"
echo ""
echo "📋 Next steps:"
echo "1. Visit gssofnt.com in your browser"
echo "2. Identify key images you want to use"
echo "3. Download them to your computer"
echo "4. Copy them to the appropriate directories above"
echo ""
echo "📖 For detailed instructions, see:"
echo "   - MANUAL_ASSET_TRANSFER.md (comprehensive guide)"
echo "   - src/assets/images/SETUP_GUIDE.md (quick setup)"
echo "   - download-assets.js (automated download script)"
echo ""
echo "💡 Pro tip: Start with 5-10 key images first!"
echo ""

# Check website status
echo "🌐 Checking website status..."
if curl -s http://localhost:3000 > /dev/null 2>&1; then
    echo "✅ Website is running at http://localhost:3000"
    echo "   You can view it while adding images!"
else
    echo "❌ Website is not running"
    echo "   Run 'npm run dev' to start it"
fi

echo ""
echo "🎯 Priority images to start with:"
echo "   - Main gurdwara exterior photo → src/assets/images/hero/hero-main.jpg"
echo "   - Prayer hall photo → src/assets/images/gurdwara/prayer-hall.jpg"
echo "   - Langar hall photo → src/assets/images/gurdwara/langar-hall.jpg"
echo "   - Community gathering → src/assets/images/events/community-gathering.jpg"
echo "   - GSS logo → src/assets/images/icons/gss-logo.png"
echo ""
echo "✨ Happy asset transferring!"

