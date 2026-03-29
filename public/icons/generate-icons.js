// Run: node generate-icons.js
// Generates simple SVG-based PNG icons for PWA
const fs = require('fs');

const sizes = [72, 96, 128, 144, 152, 192, 384, 512];

const svgIcon = (size) => `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">
  <defs>
    <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:#6366f1"/>
      <stop offset="100%" style="stop-color:#8b5cf6"/>
    </linearGradient>
  </defs>
  <rect width="${size}" height="${size}" rx="${size * 0.2}" fill="url(#grad)"/>
  <text x="50%" y="58%" font-family="Arial, sans-serif" font-size="${size * 0.35}" font-weight="900" fill="white" text-anchor="middle" dominant-baseline="middle">JK</text>
</svg>`;

sizes.forEach(size => {
  fs.writeFileSync(`icon-${size}.svg`, svgIcon(size));
  console.log(`Created icon-${size}.svg`);
});
