import { Link } from 'react-router-dom';

const categories = [
  {
    id: 1,
    name: 'Microcontrollers',
    image: '/images/category-microcontrollers.svg',
    description: 'Arduino, ESP32, and other microcontroller platforms'
  },
  {
    id: 2,
    name: 'Single Board Computers',
    image: '/images/category-sbc.svg',
    description: 'Raspberry Pi, Jetson Nano, and other SBCs'
  },
  {
    id: 3,
    name: 'Components',
    image: '/images/category-components.svg',
    description: 'Resistors, capacitors, LEDs, and more'
  },
  {
    id: 4,
    name: 'Tools',
    image: '/images/category-tools.svg',
    description: 'Soldering equipment, testers, and accessories'
  }
];

const CategorySection = () => {
  return (
    <section className="category-section">
      <h2 className="section-title">Shop by Category</h2>
      <div className="categories-container">
        {categories.map(category => (
          <div key={category.id} className="category-card">
            <div className="category-img-container">
              <img src={category.image} alt={category.name} className="category-img" onError={(e) => {
                // Fallback if SVG fails to load
                e.target.onerror = null;
                const initials = category.name.split(' ').map(word => word[0]).join('').substring(0, 2).toUpperCase();
                let color;
                switch(category.name) {
                  case 'Microcontrollers': color = '#3498db'; break;
                  case 'Single Board Computers': color = '#e74c3c'; break; 
                  case 'Components': color = '#2ecc71'; break;
                  case 'Tools': color = '#f39c12'; break;
                  default: color = '#95a5a6';
                }
                const svgContent = `
                  <svg xmlns="http://www.w3.org/2000/svg" width="400" height="250" viewBox="0 0 400 250">
                    <rect width="400" height="250" fill="${color}"/>
                    <text x="50%" y="50%" font-family="Arial, sans-serif" font-size="80" text-anchor="middle" dominant-baseline="middle" fill="white">${initials}</text>
                    <text x="50%" y="75%" font-family="Arial, sans-serif" font-size="24" text-anchor="middle" dominant-baseline="middle" fill="white">${category.name}</text>
                  </svg>
                `;
                e.target.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svgContent.trim())}`;
              }} />
            </div>
            <div className="category-info">
              <h3 className="category-name">{category.name}</h3>
              <p className="category-description">{category.description}</p>
              <Link to={`/products?category=${encodeURIComponent(category.name)}`} className="category-link">
                Browse {category.name}
              </Link>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default CategorySection; 