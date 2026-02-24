# PETER's Professional Portfolio Website

A modern, responsive multi-page portfolio website built with HTML5 semantic markup and professional CSS styling.

## Features

✨ **4 Complete Pages:**
- **Home** - Hero section with featured projects and skills showcase
- **About** - Background, experience timeline, education, and statistics
- **Portfolio** - Project gallery with filtering capabilities
- **Contact** - Contact form, services info, and FAQ section

🎨 **Design Highlights:**
- Fully responsive design (mobile, tablet, desktop)
- Semantic HTML5 markup for better SEO
- Modern gradient backgrounds
- Interactive components and animations
- Smooth scrolling and transitions
- Professional color scheme

⚙️ **Interactive Features:**
- Portfolio project filtering
- Contact form with validation
- Smooth navigation highlighting
- Scroll-to-top button
- Form data persistence with local storage
- Lightbox functionality for images
- Intersection Observer for scroll animations

## File Structure

```
windsurf/
├── index.html              # Home page
├── about.html              # About page
├── portfolio.html          # Portfolio gallery page
├── contact.html            # Contact & services page
├── css/
│   └── style.css          # Main stylesheet (all pages)
├── js/
│   └── main.js            # JavaScript functionality
└── images/                # Project images folder
```

## Getting Started

### 1. Local Setup
- No installation required! This is a pure HTML5, CSS3, and JavaScript project
- Simply open `index.html` in your web browser

### 2. Customization
- Edit the content in each HTML file to reflect your actual information
- Update project images in the `images/` folder
- Modify colors by changing CSS variables in `style.css`:
  ```css
  :root {
      --primary-color: #6366f1;
      --secondary-color: #ec4899;
      /* ... other variables ... */
  }
  ```

### 3. Adding Your Images
- Replace placeholder images in `images/` folder
- Update image paths in HTML files
- Recommended image sizes:
  - Project cards: 500x300px
  - Portfolio items: 600x400px

## Deployment Options

### Option 1: Netlify (Recommended - Free & Easy)
1. Create a free account at [netlify.com](https://www.netlify.com)
2. Drag and drop your project folder into Netlify
3. Your site will be live with automatic HTTPS!

### Option 2: GitHub Pages (Free)
1. Create a GitHub account
2. Create a new repository named `yourusername.github.io`
3. Push this project to the repository
4. Your site will be available at `yourusername.github.io`

### Option 3: Vercel (Free)
1. Go to [vercel.com](https://www.vercel.com)
2. Connect your GitHub repository
3. Deploy with one click

### Option 4: Traditional Hosting
1. Upload files via FTP to your web host
2. Ensure `.html` files are in the root directory
3. Keep `css/` and `js/` folders in the same structure

## Contact Form Integration

The contact form currently shows success/error messages in the browser. To make it functional:

**For Node.js/Express backend:**
```javascript
// Update the form submission to send to your API endpoint
// Modify the showFormMessage function in js/main.js
```

**For Third-party Services:**
- Formspree: Add `action="https://formspree.io/f/YOUR_ID"` to form
- Netlify Forms: Add `netlify` attribute to the form element
- EmailJS: Use their JavaScript library

## Browser Compatibility

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## SEO Optimization

✅ Already included:
- Semantic HTML5 elements
- Meta descriptions
- Proper heading hierarchy
- Alt text for images
- Open Graph tags (add if needed)

**To enhance further:**
1. Add favicon to `<head>`:
   ```html
   <link rel="icon" href="favicon.ico">
   ```
2. Add Open Graph tags for social sharing
3. Submit sitemap to search engines
4. Add Google Analytics

## Performance Tips

- Optimize images before uploading (use TinyPNG or similar)
- Lazy load images for faster initial load
- Minify CSS and JavaScript for production
- Use a CDN for faster global delivery

## Customization Guide

### Change Color Scheme
Edit CSS variables in `style.css`:
```css
:root {
    --primary-color: #your-color;
    --secondary-color: #your-color;
    --dark-color: #your-color;
    /* etc */
}
```

### Modify Section Content
1. Update text in HTML files
2. Add/remove sections as needed
3. Adjust grid layouts in CSS for different numbers of items

### Add New Pages
1. Create new HTML file with same structure
2. Include header and footer with navigation
3. Link to it from the navbar in all pages

## JavaScript Features

The `main.js` file includes:
- Portfolio filter functionality
- Contact form validation
- Smooth scrolling
- Active navigation highlighting
- Scroll animations
- Lightbox for images
- Local storage for form data

## Troubleshooting

**Images not showing?**
- Check if images are in the `images/` folder
- Verify the file paths match exactly (case-sensitive)

**Styles not applying?**
- Clear browser cache (Ctrl+Shift+Delete)
- Ensure `css/style.css` path is correct
- Check browser console for errors

**Links not working?**
- Verify all HTML files are in the root directory
- Check file names match exactly

## License

This portfolio template is open source and free to use for personal projects.

## Support

For questions or issues, check:
- Browser console (F12) for error messages
- File paths and naming conventions
- CSS and HTML syntax

---

**Last Updated:** February 24, 2026  
**Version:** 1.0
