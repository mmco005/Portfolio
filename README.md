# 💝 Maryneil Co - Coquette Pink Portfolio

A beautiful, responsive React portfolio website featuring a coquette pink theme. Built with React and Vite for optimal performance and development experience.

## 🎨 Features

- **Coquette Pink Theme**: Beautiful gradient backgrounds with soft pink color palette
- **Responsive Design**: Fully responsive layout that works on all devices
- **Smooth Animations**: Elegant fade-in and floating animations throughout
- **Multiple Sections**:
  - ✨ Hero Section with attractive landing
  - 📚 About Section with bio and education background
  - 💻 Skills Section showcasing technical abilities
  - 🎯 Projects Section with featured work
  - 🏆 Achievements Section with milestones
  - 📧 Contact Section with working form
  - 🧭 Navigation Bar with smooth scrolling
  - 💖 Sticky Footer with social links

## 🚀 Quick Start

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn

### Installation

1. Navigate to the project directory:
```bash
cd My-Portfolio
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173/`

### Build for Production

```bash
npm run build
```

This creates an optimized production build in the `dist/` folder.

## 🎨 Color Palette

The portfolio uses a carefully curated coquette pink color scheme:

- **Primary Pink**: `#f8a8d8`
- **Dark Pink**: `#d997b8`
- **Light Pink**: `#ffc0e0`
- **Pale Pink**: `#ffe8f5`
- **Cream**: `#fff5f9`
- **Text Dark**: `#2d1b3d`
- **Accent Gold**: `#f4d4a8`

## 📁 Project Structure

```
src/
├── components/
│   ├── Navigation.jsx & Navigation.css
│   ├── Hero.jsx & Hero.css
│   ├── About.jsx & About.css
│   ├── Skills.jsx & Skills.css
│   ├── Projects.jsx & Projects.css
│   ├── Achievements.jsx & Achievements.css
│   ├── Contact.jsx & Contact.css
│   └── Footer.jsx & Footer.css
├── App.jsx
├── index.css
└── main.jsx
```

## ✨ Customization

### Update Personal Information

Edit the components to add your own information:

- **Hero Section**: Update name and title in `src/components/Hero.jsx`
- **About Section**: Modify bio in `src/components/About.jsx`
- **Skills**: Update skill categories in `src/components/Skills.jsx`
- **Projects**: Add your projects to `src/components/Projects.jsx`
- **Achievements**: Update achievements in `src/components/Achievements.jsx`
- **Contact**: Update contact info to `src/components/Contact.jsx`

### Change Colors

Modify the CSS variables in `src/index.css` under the `:root` selector to change the color scheme.

## 📱 Responsive Breakpoints

- Mobile: < 768px
- Tablet: 768px - 1024px
- Desktop: > 1024px

## 🛠️ Technologies Used

- **React 18** - UI library
- **Vite** - Build tool and dev server
- **CSS3** - Styling with custom properties
- **JavaScript (ES6+)** - Interactivity

## 📝 Features in Detail

### Navigation
- Sticky navigation bar with smooth scrolling
- Mobile hamburger menu for smaller screens
- Active link indicators

### Hero Section
- Large, eye-catching headline with gradient text
- Call-to-action buttons
- Floating decorative elements

### About Section
- Personal bio with education history
- Key highlights in card format
- Responsive two-column layout

### Skills Section
- Organized skill categories
- Hover effects on skill tags
- Clean card layout

### Projects Section
- Multiple project cards with descriptions
- Technology tags for each project
- Hover animations and interactions

### Achievements Section
- Timeline-style achievement cards
- Emoji icons for visual interest
- Responsive grid layout

### Contact Section
- Functional contact form
- Contact information display
- Social media links
- Success message feedback

## 🎯 Next Steps

1. Replace placeholder content with your actual information
2. Add your project images and links
3. Update social media links in the Contact and Footer sections
4. Deploy to Vercel, Netlify, or your preferred hosting platform

## 📧 Contact Information

Update the following in the Contact component:
- Email address
- LinkedIn profile
- GitHub profile
- Additional social media links

## 🚀 Deployment

### Vercel (Recommended)
```bash
npm install -g vercel
vercel
```

### Netlify
```bash
npm install -g netlify-cli
netlify deploy --prod --dir=dist
```

## 📄 License

Feel free to use this template for your portfolio. No license restrictions.

---

✨ **Made with love in coquette pink** ✨
