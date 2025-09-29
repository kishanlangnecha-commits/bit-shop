import ProductList from './ProductList';

const FeaturedProducts = ({ limit = 0 }) => {
  return (
    <section className="featured-section">
      <h2 className="section-title">Featured Products</h2>
      <ProductList featured={true} limit={limit} />
    </section>
  );
};

export default FeaturedProducts; 