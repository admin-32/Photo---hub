# Photo Hub 📷

A modern, responsive photography hosting and portfolio website built with HTML, CSS, and vanilla JavaScript.

## ✨ Features

### 🎨 Gallery & Portfolio Viewing
- Browse a beautiful grid-based photo gallery
- Filter photos by category (Nature, Portrait, Urban)
- Smooth hover effects and animations
- Responsive design for all devices

### 📥 Photo Downloading
- One-click download for any photo
- Photos download in high quality
- Download notifications for user feedback
- Automatic filename generation

### 📤 Photo Sharing
- Native Web Share API integration (on supported devices)
- Fallback to clipboard copy for universal support
- Easy social media sharing
- Copy-to-clipboard notifications

### 🌍 Fully Responsive
- Mobile-first design
- Works perfectly on all devices
- Touch-friendly interface
- Optimized for performance

## 🛠️ Technologies Used

- **HTML5** - Semantic markup structure
- **CSS3** - Flexbox, CSS Grid, animations, responsive design
- **JavaScript (Vanilla)** - No frameworks or dependencies
- **Unsplash API** - Free high-quality stock photos

## 📁 Project Structure

```
Photo---hub/
├── index.html          # Main HTML structure and layout
├── style.css           # All styling and responsive design
├── script.js           # Gallery functionality and interactions
└── README.md           # This file
```

## 🚀 Getting Started

### Option 1: View Online (GitHub Pages)
1. Go to your repository Settings
2. Navigate to "Pages" section
3. Set the source to `main` branch and `/` root folder
4. Your site will be available at: `https://admin-32.github.io/Photo---hub`

### Option 2: Local Development
1. Clone the repository:
   ```bash
   git clone https://github.com/admin-32/Photo---hub.git
   cd Photo---hub
   ```

2. Open `index.html` in your browser:
   - Double-click the file, or
   - Use a local server (recommended):
     ```bash
     # Python 3
     python -m http.server 8000
     
     # Python 2
     python -m SimpleHTTPServer 8000
     
     # Node.js (using http-server)
     npx http-server
     ```
   - Visit `http://localhost:8000` in your browser

## 🎨 Customization

### Adding Your Own Photos

Edit `script.js` and update the `photos` array:

```javascript
const photos = [
    {
        id: 1,
        title: 'Your Photo Title',
        category: 'nature',  // or 'portrait', 'urban'
        image: 'https://your-image-url.jpg'
    },
    {
        id: 2,
        title: 'Another Photo',
        category: 'portrait',
        image: 'https://another-image-url.jpg'
    }
    // Add more photos...
];
```

### Changing Colors

Edit `style.css` and modify the CSS variables at the top:

```css
:root {
    --primary-color: #1a1a1a;      /* Dark header/footer */
    --secondary-color: #ffffff;     /* Light backgrounds */
    --accent-color: #ff6b6b;        /* Button/hover color */
    --light-gray: #f5f5f5;
    --dark-gray: #333333;
}
```

### Adding New Categories

1. Add a filter button in `index.html`:
   ```html
   <button class="filter-btn" data-filter="landscape">Landscape</button>
   ```

2. Update photos in `script.js` with the new category:
   ```javascript
   {
       id: 10,
       title: 'Beautiful Landscape',
       category: 'landscape',
       image: 'https://image-url.jpg'
   }
   ```

## 📱 Browser Compatibility

- ✅ Chrome 60+
- ✅ Firefox 55+
- ✅ Safari 12+
- ✅ Edge 79+
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)

## ⚡ Performance Features

- Lightweight (~15KB total)
- No external dependencies
- Lazy loading for images
- Optimized CSS animations
- Fast load times
- Mobile-optimized

## 🎯 How to Use

1. **Browse Gallery**: Scroll through the photo gallery
2. **Filter Photos**: Click filter buttons to view photos by category
3. **View Full Size**: Click a photo to open it in a modal
4. **Download**: Click the download button to save photos
5. **Share**: Use the share button to share photos with friends
6. **Contact**: Fill the contact form to get in touch

## 🔧 Features Explained

### Gallery Filter
Click the filter buttons (All, Nature, Portrait, Urban) to view photos by category. The active filter is highlighted in red.

### Photo Overlay
Hover over photos to reveal View, Download, and Share buttons. Click "View" to see the full-size image.

### Modal View
View high-quality photos in a modal popup. Close by clicking the X button, clicking outside, or pressing Escape.

### Download Functionality
Download photos with automatically generated filenames. Works in all modern browsers.

### Share Functionality
- **Web Share API**: On mobile and supported browsers, opens the native share dialog
- **Fallback**: On unsupported browsers, copies the share link to your clipboard

## 💡 Future Enhancement Ideas

- [ ] User authentication and accounts
- [ ] Photo upload functionality
- [ ] Backend database integration
- [ ] Comments and ratings system
- [ ] Social media integration
- [ ] Advanced image filters
- [ ] Lightbox gallery effects
- [ ] Search functionality
- [ ] Favorites/Wishlist feature

## 📄 License

MIT License - Feel free to use this project for personal or commercial purposes.

## 🤝 Contributing

Feel free to fork, modify, and improve this project! Here are some ways you can contribute:

1. Add new photos
2. Improve the design
3. Add new features
4. Fix bugs
5. Improve documentation

## 🐛 Troubleshooting

### Images not loading?
- Check if the image URLs are correct
- Ensure the images are publicly accessible
- Try using different image sources

### Share not working?
- On desktop browsers without Web Share API, the link will be copied to clipboard
- Check browser console for any errors
- Allow clipboard permissions if prompted

### Download not working?
- Disable ad blockers
- Check browser security settings
- Ensure images are from CORS-enabled sources

## 📞 Support

For issues, questions, or suggestions:
1. Check the GitHub issues page
2. Review the troubleshooting section above
3. Create a new issue with details

## 🎓 Learning Resources

This project is perfect for learning:
- HTML5 semantic markup
- CSS3 Flexbox and Grid
- CSS animations and transitions
- Vanilla JavaScript DOM manipulation
- Event handling in JavaScript
- Web APIs (Share, Clipboard)
- Responsive web design
- Web performance optimization

## 👏 Credits

- Built with ❤️ for photography lovers
- Photos from [Unsplash](https://unsplash.com)
- Icons are Unicode emojis

---

Made with love by Photo Hub Community 📸✨