# DesignU - Transform Your Career Today

A professional, responsive website for DesignU, a technology education platform that equips individuals with premium technology skills, business skills, and life skills.

## 🎯 Overview

DesignU is a comprehensive educational platform website featuring:
- **7 main pages**: Home, About, Blog, Opportunities, Tech School, DDM School, DesignU Online
- **Fully responsive** design optimized for all devices
- **Dynamic content** from WordPress REST API
- **Modern UI/UX** with smooth animations
- **Tech School registration form** with Google Sheets integration and email confirmations

## ✨ Key Features

- Hero slideshow with automatic transitions
- Dynamic blog and opportunities pages (WordPress API)
- Mobile sidebar navigation with animations
- Tech School registration form with Google Sheets integration
- Automatic email confirmations for registrations
- Newsletter subscription form
- Partner showcase and statistics counters
- Video testimonials and embedded content

## 🛠 Technologies

- **Frontend**: HTML5, CSS3, JavaScript (ES6+)
- **Libraries**: Font Awesome 6.0, Google Fonts (Inter)
- **APIs**: WordPress REST API, Google Apps Script
- **Features**: CSS Grid, Flexbox, CSS Variables, Intersection Observer

## 📁 File Structure

```
DesignU.io/
├── index.html, about.html, blog.html, opportunities.html
├── tech-school.html, ddm.html, designu.html
├── css/style.css          # Main stylesheet
├── js/main.js            # Main JavaScript
├── img/                  # Image assets
├── google-apps-script.js # Google Sheets integration
├── GOOGLE_SHEETS_SETUP.md # Setup guide
└── README.md             # This file
```

## 🚀 Quick Setup

1. **Serve the files** using any static file server:
   ```bash
   # Python
   python -m http.server 8000
   
   # Node.js
   npx http-server -p 8000
   
   # PHP
   php -S localhost:8000
   ```

2. **Access**: Open `http://localhost:8000` in your browser

3. **Google Sheets Integration**: See `GOOGLE_SHEETS_SETUP.md` for Tech School form setup

## 🎨 Customization

### Colors
Edit CSS variables in `css/style.css`:
```css
:root {
    --primary-color: #1B2B40;
    --secondary-color: #F7A51C;
    --text-color: #333333;
}
```

### Content
- **Contact Info**: Edit in `index.html` (top-bar section)
- **Images**: Replace files in `img/` directories
- **API Endpoint**: Update in `js/main.js` if needed

## 🌐 Browser Support

| Browser | Support |
|---------|---------|
| Chrome, Firefox, Safari, Edge | ✅ Full support |
| Mobile Safari (iOS 12+), Chrome Mobile | ✅ Full support |
| Internet Explorer 11 | ⚠️ Basic functionality |

## 📱 Responsive Breakpoints

- **Desktop**: 1200px+
- **Tablet**: 768px - 1199px
- **Mobile**: 480px - 767px
- **Small Mobile**: < 480px

## 🔌 API Integration

- **WordPress REST API**: `https://designu.io/wp-json/wp/v2/`
- **Blog Posts**: Category "Articles"
- **Opportunities**: Category "Opportunities"
- **Fallback**: Static content if API fails

## 📞 Contact

- **Website**: [designu.io](https://designu.io)
- **Email**: info@designu.io
- **Phone**: +234 916 463 8956
- **Address**: 2 Insha-Allah close, off Ramat crescent, Ogudu, Lagos

### Social Media
- Facebook: [@designuonline](https://facebook.com/designuonline)
- Twitter: [@nerdzfactory_co](https://X.com/nerdzfactory_co)
- LinkedIn: [@designuonline](https://linkedin.com/designuonline)
- Instagram: [@designuonline](https://instagram.com/designuonline)

## 📚 Additional Documentation

- **GOOGLE_SHEETS_SETUP.md**: Complete guide for Google Sheets integration and email confirmations
- **google-apps-script.js**: Google Apps Script code for form submissions

---

**Built with ❤️ for DesignU**

For technical support, contact the development team.
